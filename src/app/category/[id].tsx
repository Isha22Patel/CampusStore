import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { Category } from '@/types/category';
import { Product } from '@/types/product';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

type ProductGridItem =
  | (Product & { isSpacer?: false })
  | { id: string; isSpacer: true };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const router = useRouter();

  const categoryId = Array.isArray(id) ? id[0] : id;

  const [category, setCategory] = useState<Category | null>(null);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadCategoryAndProducts() {
      // Reset stale state whenever route parameter changes.
      setCategory(null);
      setCategoryProducts([]);
      setErrorMessage(null);

      if (!categoryId || !/^\d+$/.test(categoryId)) {
        setIsLoading(false);
        return;
      }

      const numericCategoryId = Number(categoryId);
      if (!Number.isSafeInteger(numericCategoryId) || numericCategoryId <= 0) {
        setIsLoading(false);
        return;
      }

      if (supabaseConfigError || !supabase) {
        setErrorMessage(supabaseConfigError ?? 'Supabase client is not configured.');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      const [categoryRes, productsRes] = await Promise.all([
        supabase
          .from('category')
          .select('id, name, image')
          .eq('id', numericCategoryId)
          .maybeSingle(),
        supabase
          .from('products')
          .select('id, name, image, category_id, quantity, price')
          .eq('category_id', numericCategoryId)
          .order('id', { ascending: true }),
      ]);

      if (!isActive) {
        return;
      }

      if (categoryRes.error || productsRes.error) {
        const message =
          categoryRes.error?.message ||
          productsRes.error?.message ||
          'Unable to load products from Supabase.';
        setErrorMessage(message);
        setIsLoading(false);
        return;
      }

      if (!categoryRes.data) {
        setCategory(null);
        setCategoryProducts([]);
        setIsLoading(false);
        return;
      }

      const normalizedCategory: Category = {
        id: String(categoryRes.data.id),
        name: categoryRes.data.name ?? 'Category',
        image: categoryRes.data.image ?? '',
      };

      const normalizedProducts: Product[] = (productsRes.data ?? []).map((item) => ({
        id: String(item.id),
        name: item.name ?? 'Unnamed Product',
        image: item.image ?? '',
        category_id: String(item.category_id),
        quantity: item.quantity ?? '',
        price: Number(item.price),
      }));

      setCategory(normalizedCategory);
      setCategoryProducts(normalizedProducts);
      setIsLoading(false);
    }

    loadCategoryAndProducts();

    return () => {
      isActive = false;
    };
  }, [categoryId, retryCount]);

  function handleAddProduct(product: Product) {
    Alert.alert(product.name, 'Cart functionality coming soon!');
  }

  function handleRetry() {
    setRetryCount((prev) => prev + 1);
  }

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centeredContainer}>
          <View style={styles.statusCard}>
            <Text style={styles.statusTitle}>Loading products...</Text>
            <Text style={styles.statusText}>
              Fetching category details and products from Supabase.
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (errorMessage) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centeredContainer}>
          <View style={[styles.statusCard, styles.errorCard]}>
            <Text style={styles.errorBadge}>REQUEST ERROR</Text>
            <Text style={styles.statusTitle}>Could not load category</Text>
            <Text style={styles.statusText}>{errorMessage}</Text>
            <View style={styles.errorActions}>
              <Pressable
                onPress={handleRetry}
                style={({ pressed }) => [styles.actionButton, pressed && styles.buttonPressed]}
              >
                <Text style={styles.actionButtonText}>Retry</Text>
              </Pressable>
              <Pressable
                onPress={() => router.back()}
                style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}
              >
                <Text style={styles.secondaryButtonText}>Go Back</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // Separate error view when the route ID does not match any category in Supabase.
  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centeredContainer}>
          <View style={styles.notFoundCard}>
            <Text style={styles.notFoundBadge}>INVALID ROUTE</Text>
            <Text style={styles.notFoundTitle}>Category not found</Text>
            <Text style={styles.notFoundText}>
              We could not find a campus category matching that ID.
            </Text>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [styles.actionButton, pressed && styles.buttonPressed]}
            >
              <Text style={styles.actionButtonText}>Go Back</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // Add a layout-only empty cell when product count is odd so the last card keeps 48% width.
  const gridData: ProductGridItem[] =
    categoryProducts.length % 2 === 1
      ? [...categoryProducts, { id: 'layout-spacer', isSpacer: true }]
      : categoryProducts;

  const renderHeader = () => (
    <View style={styles.headerCard}>
      <Text style={styles.categoryLabel}>CATEGORY</Text>
      <Text style={styles.categoryTitle}>{category.name}</Text>
      <Text style={styles.productCount}>
        {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'} available
      </Text>
      <Text style={styles.categoryDescription}>
        Live campus inventory for {category.name}, updated directly from Supabase.
      </Text>
    </View>
  );

  // Visually distinct empty state for a valid category that currently has zero products.
  const renderEmpty = () => (
    <View style={styles.emptyCard}>
      <Text style={styles.emptyBadge}>OUT OF STOCK</Text>
      <Text style={styles.emptyTitle}>No products available yet</Text>
      <Text style={styles.emptyText}>
        There are currently no available products listed under {category.name}. Please check back
        soon or explore another category.
      </Text>
      <Pressable
        onPress={() => router.back()}
        style={({ pressed }) => [styles.emptyButton, pressed && styles.buttonPressed]}
      >
        <Text style={styles.emptyButtonText}>Browse Other Categories</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <FlatList
        data={gridData}
        renderItem={({ item }) =>
          item.isSpacer ? (
            <View style={styles.spacerCard} />
          ) : (
            <ProductCard product={item} onAdd={handleAddProduct} />
          )
        }
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F6F1',
  },
  listContent: {
    padding: 16,
    paddingBottom: 28,
    flexGrow: 1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  spacerCard: {
    width: '48%',
    marginBottom: 14,
  },
  headerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E0D5',
    padding: 18,
    marginBottom: 16,
    gap: 4,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D96B27',
    letterSpacing: 0.8,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B3B2B',
  },
  productCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#29523D',
    marginTop: 2,
  },
  categoryDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5C6B63',
    marginTop: 4,
  },
  emptyCard: {
    backgroundColor: '#FFF9F3',
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#E8B892',
    padding: 24,
    alignItems: 'center',
    marginTop: 8,
    gap: 8,
  },
  emptyBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D96B27',
    letterSpacing: 0.8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B3B2B',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5C6B63',
    textAlign: 'center',
  },
  emptyButton: {
    marginTop: 8,
    backgroundColor: '#D96B27',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  emptyButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E0D5',
    padding: 22,
    gap: 8,
  },
  errorCard: {
    backgroundColor: '#FFF7F5',
    borderColor: '#E7B4A8',
  },
  errorBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B4432C',
    letterSpacing: 0.8,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B3B2B',
  },
  statusText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5C6B63',
  },
  errorActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  notFoundCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E0D5',
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  notFoundBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B4432C',
    letterSpacing: 0.8,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B3B2B',
  },
  notFoundText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5C6B63',
    textAlign: 'center',
  },
  actionButton: {
    marginTop: 8,
    backgroundColor: '#1B3B2B',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  secondaryButton: {
    marginTop: 8,
    backgroundColor: '#EDE9DF',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B3B2B',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

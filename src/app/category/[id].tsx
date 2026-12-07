import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

const categoryDescriptions: Record<string, string> = {
  stationery: 'Notebooks, pens, and study supplies ready for lectures and labs.',
  snacks: 'Quick energy bites and chilled drinks for busy campus breaks.',
  'study-accessories': 'Practical desk gear to keep late-night study sessions comfortable.',
  'water-bottles': 'Reusable bottles and insulated flasks built for long days on campus.',
  'room-essentials': 'Everyday dorm and hostel items to keep your space organized.',
};

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAddProduct(product: Product) {
    Alert.alert(product.name, 'Cart functionality coming soon!');
  }

  // Separate error view when the route ID does not match any known category.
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

  const description =
    categoryDescriptions[category.id] ??
    'Browse campus essentials stocked for students in this category.';

  const renderHeader = () => (
    <View style={styles.headerCard}>
      <Text style={styles.categoryLabel}>CATEGORY</Text>
      <Text style={styles.categoryTitle}>{category.name}</Text>
      <Text style={styles.productCount}>
        {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'} available
      </Text>
      <Text style={styles.categoryDescription}>{description}</Text>
    </View>
  );

  // Visually distinct empty state for a valid category that currently has zero products.
  const renderEmpty = () => (
    <View style={styles.emptyCard}>
      <Text style={styles.emptyBadge}>OUT OF STOCK</Text>
      <Text style={styles.emptyTitle}>No products available yet</Text>
      <Text style={styles.emptyText}>
        There are currently no products listed under {category.name}. Please check back soon or
        explore another category.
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
        data={categoryProducts}
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAddProduct} />}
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
  buttonPressed: {
    opacity: 0.8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryCard } from '@/components/CategoryCard';
import { Category } from '@/types/category';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const trimmedQuery = searchQuery.trim();

  useEffect(() => {
    let isMounted = true;

    async function loadCategories() {
      if (supabaseConfigError || !supabase) {
        if (isMounted) {
          setErrorMessage(supabaseConfigError ?? 'Supabase client is not configured.');
          setCategories([]);
          setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);
      setErrorMessage(null);

      const { data, error } = await supabase
        .from('category')
        .select('id, name, image')
        .order('id', { ascending: true });

      if (!isMounted) {
        return;
      }

      if (error) {
        setErrorMessage(error.message || 'Unable to load categories from Supabase.');
        setCategories([]);
        setIsLoading(false);
        return;
      }

      const normalizedCategories: Category[] = (data ?? []).map((item) => ({
        id: String(item.id),
        name: item.name ?? 'Unnamed Category',
        image: item.image ?? '',
      }));

      setCategories(normalizedCategories);
      setIsLoading(false);
    }

    loadCategories();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  function handleClearSearch() {
    setSearchQuery('');
  }

  function handleCategoryPress(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  function handleRetry() {
    setRetryCount((prev) => prev + 1);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Horizontal campus header */}
      <View style={styles.headerRow}>
        <View style={styles.headerBrand}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.tagline}>Ready for your next class</Text>
        </View>

        <View style={styles.locationBadge}>
          <Text style={styles.locationLabel}>CAMPUS</Text>
          <Text style={styles.locationText}>North Quad</Text>
        </View>
      </View>

      {/* Controlled search bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchBarRow}>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search notebooks, snacks, water bottles..."
            placeholderTextColor="#7A8A80"
          />

          {searchQuery.length > 0 && (
            <Pressable
              onPress={handleClearSearch}
              style={({ pressed }) => [styles.clearButton, pressed && styles.clearButtonPressed]}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <View style={styles.searchPreviewBox}>
            <Text style={styles.searchPreviewText}>Searching for: {trimmedQuery}</Text>
          </View>
        )}
      </View>

      {/* Main scrollable content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionDescription}>
            Browse everyday stationery, study gear, dorm essentials, and quick snacks stocked for
            students across campus.
          </Text>
        </View>

        {isLoading ? (
          <View style={styles.statusCard}>
            <Text style={styles.statusTitle}>Loading categories...</Text>
            <Text style={styles.statusText}>
              Fetching the latest campus categories from Supabase.
            </Text>
          </View>
        ) : errorMessage ? (
          <View style={[styles.statusCard, styles.errorCard]}>
            <Text style={styles.errorBadge}>CONNECTION ERROR</Text>
            <Text style={styles.statusTitle}>Could not load categories</Text>
            <Text style={styles.statusText}>{errorMessage}</Text>
            <Pressable
              onPress={handleRetry}
              style={({ pressed }) => [styles.retryButton, pressed && styles.clearButtonPressed]}
            >
              <Text style={styles.retryButtonText}>Retry</Text>
            </Pressable>
          </View>
        ) : categories.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyBadge}>EMPTY CATALOGUE</Text>
            <Text style={styles.statusTitle}>No categories available</Text>
            <Text style={styles.statusText}>
              There are currently no campus categories published in the catalogue.
            </Text>
          </View>
        ) : (
          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={() => handleCategoryPress(category)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F6F1',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: '#1B3B2B',
  },
  headerBrand: {
    flex: 1,
    paddingRight: 12,
  },
  appName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  tagline: {
    fontSize: 13,
    color: '#D2E2D8',
    marginTop: 2,
  },
  locationBadge: {
    backgroundColor: '#29523D',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 7,
    alignItems: 'flex-end',
  },
  locationLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#F4A261',
    letterSpacing: 0.8,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 1,
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 14,
    backgroundColor: '#1B3B2B',
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    gap: 10,
  },
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 15,
    color: '#1B3B2B',
  },
  clearButton: {
    backgroundColor: '#F3EFE6',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginLeft: 8,
  },
  clearButtonPressed: {
    opacity: 0.75,
  },
  clearButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D96B27',
  },
  searchPreviewBox: {
    backgroundColor: '#29523D',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchPreviewText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B3B2B',
    marginBottom: 6,
  },
  sectionDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5C6B63',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E0D5',
    padding: 20,
    gap: 6,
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
  emptyCard: {
    backgroundColor: '#FFF9F3',
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#E8B892',
    padding: 22,
    alignItems: 'center',
    gap: 6,
  },
  emptyBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D96B27',
    letterSpacing: 0.8,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B3B2B',
  },
  statusText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5C6B63',
  },
  retryButton: {
    alignSelf: 'flex-start',
    marginTop: 8,
    backgroundColor: '#1B3B2B',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  retryButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

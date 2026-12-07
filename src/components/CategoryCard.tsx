import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: () => void;
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.imageWrapper}>
        {hasImageError || !category.image ? (
          <View style={styles.imageFallback}>
            <Text style={styles.fallbackText}>{category.name.slice(0, 2).toUpperCase()}</Text>
          </View>
        ) : (
          <Image
            source={{ uri: category.image }}
            style={styles.image}
            onError={() => setHasImageError(true)}
          />
        )}
      </View>

      <View style={styles.labelContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {category.name}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E0D5',
    marginBottom: 14,
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.85,
  },
  imageWrapper: {
    width: '100%',
    height: 112,
    backgroundColor: '#EDE9DF',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DCE7E0',
  },
  fallbackText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B3B2B',
  },
  labelContainer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    minHeight: 56,
    justifyContent: 'center',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1B3B2B',
  },
});

import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        {hasImageError || !product.image ? (
          <View style={styles.imageFallback}>
            <Text style={styles.fallbackText}>{product.name.slice(0, 2).toUpperCase()}</Text>
          </View>
        ) : (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            onError={() => setHasImageError(true)}
          />
        )}
      </View>

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity} numberOfLines={1}>
          {product.quantity}
        </Text>

        <View style={styles.footerRow}>
          <Text style={styles.price}>₹{product.price}</Text>

          <Pressable
            onPress={() => onAdd(product)}
            style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
          >
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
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
  imageWrapper: {
    width: '100%',
    height: 118,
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
    fontSize: 20,
    fontWeight: '700',
    color: '#1B3B2B',
  },
  details: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
    gap: 6,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B3B2B',
    lineHeight: 19,
    minHeight: 38,
  },
  quantity: {
    fontSize: 12,
    color: '#5C6B63',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B3B2B',
  },
  addButton: {
    backgroundColor: '#D96B27',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  addButtonPressed: {
    opacity: 0.8,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
});

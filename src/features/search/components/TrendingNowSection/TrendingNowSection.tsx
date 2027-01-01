import { memo }            from 'react';
import { Text, View }      from 'react-native';
import type { components } from '@/shared/api/schema';
import { ProductCard }     from '@/shared/components/ProductCard';
import { styles }          from './TrendingNowSection.styles';

export type ProductListItemDto = components['schemas']['ProductListItemDto'];

export type TrendingNowSectionProps = {
  products?: ProductListItemDto[];
  favoriteIds?: Set<string>;
  onProductPress?: (product: ProductListItemDto) => void;
  onFavoritePress?: (product: ProductListItemDto) => void;
};

export const TrendingNowSection = memo(function TrendingNowSection({
  products = [],
  favoriteIds,
  onProductPress,
  onFavoritePress,
}: TrendingNowSectionProps) {
  if (products.length === 0) {
    return null;
  }

  const visibleProducts = products.slice(0, 2);

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>TRENDING NOW</Text>

      <View style={styles.row}>
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favoriteIds?.has(product.id)}
            onPress={onProductPress}
            onFavoritePress={onFavoritePress}
          />
        ))}

        {visibleProducts.length === 1 ? <View style={styles.spacer} /> : null}
      </View>
    </View>
  );
});

import { memo }                  from 'react';
import { Pressable, Text, View } from 'react-native';
import type { components }       from '@/shared/api/schema';
import { ProductCard }           from '@/shared/components/ProductCard';
import { colors }                from '@/shared/theme';
import { ArrowIcon }             from '@/shared/ui/icons';
import { styles }                from './BestSellersSection.styles';

export type ProductListItemDto = components['schemas']['ProductListItemDto'];

export type BestSellersSectionProps = {
  products?: ProductListItemDto[];
  favoriteIds?: Set<string>;
  onSeeAllPress?: () => void;
  onProductPress?: (product: ProductListItemDto) => void;
  onFavoritePress?: (product: ProductListItemDto) => void;
};

export const BestSellersSection = memo(function BestSellersSection({
  products = [],
  favoriteIds,
  onSeeAllPress,
  onProductPress,
  onFavoritePress,
}: BestSellersSectionProps) {
  if (products.length === 0) {
    return null;
  }

  const visibleProducts = products.slice(0, 2);

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.heading}>BEST SELLERS</Text>

        <Pressable
          onPress={onSeeAllPress}
          hitSlop={8}
          style={({ pressed }) => [
            styles.seeAllButton,
            pressed && styles.seeAllPressed,
          ]}
        >
          <Text style={styles.seeAllText}>SEE ALL</Text>
          <ArrowIcon size={18} length={32} color={colors.warmCream} />
        </Pressable>
      </View>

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
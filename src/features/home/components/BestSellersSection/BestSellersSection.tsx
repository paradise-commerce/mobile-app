import { Pressable, Text, View } from 'react-native';
import type { components }       from '@/shared/api/schema';
import { ProductCard }           from '@/shared/components/ProductCard';
import { colors }                from '@/shared/theme';
import { ArrowIcon }             from '@/shared/ui/icons/ArrowIcon';
import { styles }                from './BestSellersSection.styles';

export type ProductListItemDto = components['schemas']['ProductListItemDto'];

export type BestSellersSectionProps = {
  products?: ProductListItemDto[];
  favoriteIds?: Set<string>;
  onSeeAllPress?: () => void;
  onProductPress?: (product: ProductListItemDto) => void;
  onFavoritePress?: (product: ProductListItemDto) => void;
};

export function BestSellersSection({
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
        {visibleProducts.map((product) => {
          const firstImage = product.colors[0]?.images[0] ?? null;
          const title = product.title.en || product.title.uk;
          const priceText = `${product.price.symbol}${product.price.amount}`;

          return (
            <ProductCard
              key={product.id}
              title={title}
              priceText={priceText}
              imageUrl={firstImage}
              isFavorite={favoriteIds?.has(product.id)}
              onPress={onProductPress ? () => onProductPress(product) : undefined}
              onFavoritePress={
                onFavoritePress ? () => onFavoritePress(product) : undefined
              }
            />
          );
        })}

        {visibleProducts.length === 1 ? <View style={styles.spacer} /> : null}
      </View>
    </View>
  );
}
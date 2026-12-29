import { memo, useCallback }       from "react";
import { View }                    from "react-native";
import { ProductCard }             from "@/shared/components/ProductCard";
import type { ProductListItemDto } from "../ProductsGrid";

export const ProductGridItem = memo(function ProductGridItem({
  item,
  cardWidth,
  isFavorite,
  onProductPress,
  onFavoritePress,
}: {
  item: ProductListItemDto;
  cardWidth: number;
  isFavorite: boolean;
  onProductPress?: (product: ProductListItemDto) => void;
  onFavoritePress?: (product: ProductListItemDto) => void;
}) {
  const handlePress = useCallback(() => {
    onProductPress?.(item);
  }, [item, onProductPress]);

  const handleFavoritePress = useCallback(() => {
    onFavoritePress?.(item);
  }, [item, onFavoritePress]);

  const firstImage = item.colors[0]?.images[0] ?? null;
  const title = item.title.en || item.title.uk;
  const priceText = `${item.price.symbol}${item.price.amount}`;

  return (
    <View style={{ flex: 1, maxWidth: cardWidth }}>
      <ProductCard
        title={title}
        priceText={priceText}
        imageUrl={firstImage}
        isFavorite={isFavorite}
        onPress={onProductPress ? handlePress : undefined}
        onFavoritePress={onFavoritePress ? handleFavoritePress : undefined}
      />
    </View>
  );
});
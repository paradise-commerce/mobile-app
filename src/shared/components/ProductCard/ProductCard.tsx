import { memo, useCallback, useState }  from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import type { components }              from '@/shared/api/schema';
import { colors }                       from '@/shared/theme';
import { HeartIcon }                    from '@/shared/ui/icons/HeartIcon';
import { styles }                       from './ProductCard.styles';

export type ProductListItemDto = components['schemas']['ProductListItemDto'];

export type ProductCardProps = {
  product: ProductListItemDto;
  isFavorite?: boolean;
  onPress?: (product: ProductListItemDto) => void;
  onFavoritePress?: (product: ProductListItemDto) => void;
};

export const ProductCard = memo(function ProductCard({
  product,
  isFavorite = false,
  onPress,
  onFavoritePress,
}: ProductCardProps) {
  const [hasError, setHasError] = useState(false);

  const handlePress = useCallback(() => {
    onPress?.(product);
  }, [onPress, product]);

  const handleFavoritePress = useCallback(() => {
    onFavoritePress?.(product);
  }, [onFavoritePress, product]);

  const firstImage = product.colors[0]?.images[0] ?? null;
  const title = product.title.en || product.title.uk;
  const priceText = `${product.price.symbol}${product.price.amount}`;
  const source = firstImage && !hasError ? { uri: firstImage } : undefined;

  return (
    <Pressable
      onPress={onPress ? handlePress : undefined}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Pressable
        onPress={onFavoritePress ? handleFavoritePress : undefined}
        hitSlop={8}
        style={styles.favoriteButton}
      >
        <HeartIcon
          size={36}
          color={colors.deepBlack}
          filled={isFavorite}
          strokeWidth={1}
        />
      </Pressable>

      <View style={styles.imageContainer}>
        {source ? (
          <Image
            source={source}
            style={styles.image}
            resizeMode="contain"
            onError={() => setHasError(true)}
          />
        ) : null}
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.price} numberOfLines={1}>
          {priceText}
        </Text>
      </View>
    </Pressable>
  );
});
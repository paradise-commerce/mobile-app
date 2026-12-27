import { useState }  from 'react';
import { colors }    from '@/shared/theme';
import { HeartIcon } from '@/shared/ui/icons/HeartIcon';
import { styles }    from './ProductCard.styles';

import {
  Image,
  ImageSourcePropType,
  Pressable,
  Text,
  View
} from 'react-native';

export type ProductCardProps = {
  title: string;
  priceText: string;
  imageUrl?: string | null;
  imageSource?: ImageSourcePropType;
  isFavorite?: boolean;
  onPress?: () => void;
  onFavoritePress?: () => void;
};

export function ProductCard({
  title,
  priceText,
  imageUrl,
  imageSource,
  isFavorite = false,
  onPress,
  onFavoritePress,
}: ProductCardProps) {
  const [hasError, setHasError] = useState(false);

  const source =
    imageSource ?? (imageUrl && !hasError ? { uri: imageUrl } : undefined);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Pressable
        onPress={onFavoritePress}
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
}
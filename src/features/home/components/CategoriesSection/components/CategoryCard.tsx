import { useId, useState }                       from 'react';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { typography }                            from '@/shared/theme';
import { styles }                                from './CategoryCard.styles';

import {
  Image,
  ImageSourcePropType,
  Pressable,
  Text,
  View,
} from 'react-native';

export type CategoryCardProps = {
  title: string;
  imageUrl?: string | null;
  imageSource?: ImageSourcePropType;
  blurRadius?: number;
  width?: number;
  onPress?: () => void;
};

export function CategoryCard({
  title,
  imageUrl,
  imageSource,
  blurRadius = 8,
  width,
  onPress,
}: CategoryCardProps) {
  const [hasError, setHasError] = useState(false);
  const gradientId = useId();

  const source = imageSource
    ?? (imageUrl && !hasError
      ? { uri: imageUrl }
      : undefined);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        width !== undefined && { width },
        pressed && styles.cardPressed,
      ]}
    >
      {source ? (
        <Image
          source={source}
          style={styles.image}
          resizeMode="cover"
          blurRadius={blurRadius}
          onError={() => setHasError(true)}
        />
      ) : null}

      <View style={styles.overlay} pointerEvents="none">
        <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <Defs>
            <RadialGradient id={gradientId} cx="50%" cy="50%" rx="60%" ry="60%">
              <Stop offset="0%"   stopColor="#151617" stopOpacity={0.80} />
              <Stop offset="65%"  stopColor="#151617" stopOpacity={0.35} />
              <Stop offset="100%" stopColor="#151617" stopOpacity={0.15} />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="100" height="100" fill={`url(#${gradientId})`} />
        </Svg>
      </View>

      <Text
        style={[typography.antonio2, styles.title]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {title.toUpperCase()}
      </Text>
    </Pressable>
  );
}
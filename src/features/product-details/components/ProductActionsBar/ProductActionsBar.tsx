import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets }     from 'react-native-safe-area-context';
import { colors }                from '@/shared/theme';
import { HeartIcon }             from '@/shared/ui/icons/HeartIcon';
import { styles }                from './ProductActionsBar.styles';

export type ProductActionsBarProps = {
  isAddToCartDisabled?: boolean;
  isFavorite?: boolean;
  onAddToCartPress?: () => void;
  onFavoritePress?: () => void;
};

export function ProductActionsBar({
  isAddToCartDisabled = false,
  isFavorite = false,
  onAddToCartPress,
  onFavoritePress,
}: ProductActionsBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 12) },
      ]}
    >
      <Pressable
        onPress={onAddToCartPress}
        disabled={isAddToCartDisabled}
        accessibilityRole="button"
        accessibilityState={{ disabled: isAddToCartDisabled }}
        style={({ pressed }) => [
          styles.addToCartButton,
          isAddToCartDisabled && styles.addToCartButtonDisabled,
          pressed && !isAddToCartDisabled && styles.buttonPressed,
        ]}
      >
        <Text
          style={[
            styles.addToCartText,
            isAddToCartDisabled && styles.addToCartTextDisabled,
          ]}
        >
          ADD TO CART
        </Text>
      </Pressable>

      <Pressable
        onPress={onFavoritePress}
        accessibilityRole="button"
        accessibilityLabel={
          isFavorite ? 'Remove from favorites' : 'Add to favorites'
        }
        accessibilityState={{ selected: isFavorite }}
        style={({ pressed }) => [
          styles.favoriteButton,
          pressed && styles.buttonPressed,
        ]}
      >
        <HeartIcon
          size={36}
          color={colors.deepBlack}
          filled={isFavorite}
          strokeWidth={1.6}
        />
      </Pressable>
    </View>
  );
}

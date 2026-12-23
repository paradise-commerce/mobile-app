import { Pressable, View }     from 'react-native';
import { BellIcon, HeartIcon } from '@/shared/ui/icons';
import { colors }              from '@/shared/theme';
import { styles }              from './HeroActions.styles';

type HeroActionsProps = {
  onFavoritePress?:     () => void;
  onNotificationPress?: () => void;
  isFavorite?: boolean;
};

export function HeroActions({
  onFavoritePress,
  onNotificationPress,
  isFavorite = false,
}: HeroActionsProps) {
  return (
    <View style={styles.actionsContainer}>
      <Pressable
        style={styles.actionButton}
        onPress={onFavoritePress}
        accessibilityRole="button"
        accessibilityLabel="Додати в обране"
        hitSlop={6}
      >
        <HeartIcon
          size={32}
          color={colors.deepBlack}
          strokeWidth={1}
          filled={isFavorite}
        />
      </Pressable>

      <Pressable
        style={styles.actionButton}
        onPress={onNotificationPress}
        accessibilityRole="button"
        accessibilityLabel="Сповіщення про дроп"
        hitSlop={6}
      >
        <BellIcon
          size={32}
          color={colors.deepBlack}
          strokeWidth={1}
        />
      </Pressable>
    </View>
  );
}
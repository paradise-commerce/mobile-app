import { Pressable, Text, View } from 'react-native';
import { colors }                from '@/shared/theme';
import { BagIcon, BrandLogo }    from '@/shared/ui/icons';
import { ArrowIcon }             from '@/shared/ui/icons/ArrowIcon';
import { styles }                from './CatalogHeader.styles';

export type CatalogHeaderProps = {
  title?: string;
  onBackPress?: () => void;
  onCartPress?: () => void;
};

export function CatalogHeader({
  title = 'CATALOG',
  onBackPress,
  onCartPress,
}: CatalogHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.leftGroup}>
        <Pressable
          onPress={onBackPress}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Back"
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.iconButtonPressed,
          ]}
        >
          <ArrowIcon
            direction="left"
            size={32}
            length={22}
            strokeWidth={2}
            color={colors.warmCream}
          />
        </Pressable>

        <View style={styles.titleGroup}>
          <Text style={styles.title}>{title}</Text>
          <BrandLogo size={54} color={colors.goldenYellow} />
        </View>
      </View>

      <Pressable
        onPress={onCartPress}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Cart"
        style={({ pressed }) => [
          styles.iconButton,
          pressed && styles.iconButtonPressed,
        ]}
      >
        <BagIcon size={32} color={colors.warmCream} strokeWidth={1.8} />
      </Pressable>
    </View>
  );
}

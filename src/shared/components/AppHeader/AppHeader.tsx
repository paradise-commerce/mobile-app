import { ReactNode }             from 'react';
import { Pressable, Text, View } from 'react-native';
import { router }                from 'expo-router';
import { colors }                from '@/shared/theme';
import { BrandLogo }             from '@/shared/ui/icons';
import { ArrowIcon }             from '@/shared/ui/icons/ArrowIcon';
import { styles }                from './AppHeader.styles';

export type AppHeaderProps = {
  title?: string;
  leftIcon?: ReactNode | null;
  onLeftPress?: () => void;
  leftAccessibilityLabel?: string;
  rightIcon?: ReactNode | null;
  onRightPress?: () => void;
  rightAccessibilityLabel?: string;
};

function handleDefaultBack() {
  if (router.canGoBack()) {
    router.back();
    return;
  }

  router.replace('/');
}

export function AppHeader({
  title = 'PARADISE',
  leftIcon,
  onLeftPress = handleDefaultBack,
  leftAccessibilityLabel = 'Back',
  rightIcon = null,
  onRightPress,
  rightAccessibilityLabel,
}: AppHeaderProps) {
  const resolvedLeftIcon =
    leftIcon === undefined ? (
      <ArrowIcon
        direction="left"
        size={28}
        length={22}
        strokeWidth={2}
        color={colors.warmCream}
      />
    ) : (
      leftIcon
    );

  return (
    <View style={styles.header}>
      <View style={styles.leftGroup}>
        {resolvedLeftIcon ? (
          <Pressable
            onPress={onLeftPress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={leftAccessibilityLabel}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.iconButtonPressed,
            ]}
          >
            {resolvedLeftIcon}
          </Pressable>
        ) : null}

        <View style={styles.titleGroup}>
          <Text style={styles.title}>{title}</Text>
          <BrandLogo size={38} color={colors.goldenYellow} />
        </View>
      </View>

      {rightIcon ? (
        <Pressable
          onPress={onRightPress}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={rightAccessibilityLabel}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.iconButtonPressed,
          ]}
        >
          {rightIcon}
        </Pressable>
      ) : null}
    </View>
  );
}

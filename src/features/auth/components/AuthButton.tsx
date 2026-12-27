import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
} from 'react-native';

type AuthButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost';

type AuthButtonProps = Omit<
  PressableProps,
  'style' | 'children'
> & {
  title: string;
  variant?: AuthButtonVariant;
  loading?: boolean;
  loadingTitle?: string;
};

export function AuthButton({
  title,
  variant = 'primary',
  loading = false,
  loadingTitle = 'Зачекайте...',
  disabled = false,
  ...buttonProps
}: AuthButtonProps) {
  const isDisabled = disabled || loading;

  const isPrimary = variant === 'primary';

  return (
    <Pressable
      {...buttonProps}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={
        buttonProps.accessibilityLabel ?? title
      }
      accessibilityState={{
        ...buttonProps.accessibilityState,
        disabled: isDisabled,
        busy: loading,
      }}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && !isDisabled && styles.pressed,
        disabled && !loading && styles.disabled,
      ]}
    >
      <View style={styles.content}>
        {loading && (
          <ActivityIndicator
            size="small"
            color={
              isPrimary
                ? '#17181A'
                : '#EBB73F'
            }
          />
        )}

        <Text
          style={[
            styles.title,
            isPrimary
              ? styles.primaryTitle
              : styles.secondaryTitle,
          ]}
        >
          {loading ? loadingTitle : title}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },

  primary: {
    backgroundColor: '#EBB73F',
    borderColor: '#EBB73F',
  },

  secondary: {
    backgroundColor: 'transparent',
    borderColor: '#EBB73F',
  },

  ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },

  pressed: {
    opacity: 0.75,
  },

  disabled: {
    opacity: 0.45,
  },

  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  title: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    flexShrink: 1,
  },

  primaryTitle: {
    color: '#17181A',
  },

  secondaryTitle: {
    color: '#EBB73F',
  },
});

import { useState } from 'react';

import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

type AuthInputProps = Omit<
  TextInputProps,
  'style' | 'secureTextEntry'
> & {
  label: string;
  error?: string;
  isPassword?: boolean;
};

export function AuthInput({
  label,
  error,
  isPassword = false,
  editable = true,
  ...inputProps
}: AuthInputProps) {
  const [passwordVisible, setPasswordVisible] =
    useState(false);

  const [isFocused, setIsFocused] =
    useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
      </Text>

      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputFocused,
          !editable && styles.inputDisabled,
          !!error && styles.inputError,
        ]}
      >
        <TextInput
          {...inputProps}
          style={styles.input}
          editable={editable}
          placeholderTextColor="#888888"
          secureTextEntry={
            isPassword && !passwordVisible
          }
          onFocus={(event) => {
            setIsFocused(true);
            inputProps.onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            inputProps.onBlur?.(event);
          }}
          accessibilityLabel={
            inputProps.accessibilityLabel ?? label
          }
        />

        {isPassword && (
          <Pressable
            style={styles.visibilityButton}
            disabled={!editable}
            accessibilityRole="button"
            accessibilityLabel={
              passwordVisible
                ? 'Приховати пароль'
                : 'Показати пароль'
            }
            onPress={() => {
              setPasswordVisible(
                (previous) => !previous,
              );
            }}
          >
            <Text style={styles.visibilityText}>
              {passwordVisible
                ? 'Приховати'
                : 'Показати'}
            </Text>
          </Pressable>
        )}
      </View>

      {!!error && (
        <Text
          style={styles.errorText}
          accessibilityLiveRegion="polite"
        >
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },

  label: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },

  inputContainer: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A2C30',
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 6,
  },

  inputFocused: {
    borderColor: '#EBB73F',
  },

  inputError: {
    borderColor: '#EF6666',
  },

  inputDisabled: {
    opacity: 0.5,
  },

  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 16,
  },

  visibilityButton: {
    paddingHorizontal: 12,
    minHeight: 48,
    justifyContent: 'center',
  },

  visibilityText: {
    color: '#EBB73F',
    fontSize: 12,
    fontWeight: '500',
  },

  errorText: {
    color: '#EF6666',
    fontSize: 12,
    lineHeight: 17,
  },
});

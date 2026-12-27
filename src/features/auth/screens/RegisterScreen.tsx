import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthInput } from '../components/AuthInput';
import { AuthButton } from '../components/AuthButton';
import { useRegisterForm } from '../hooks/useRegisterForm';

import type { AuthUser } from '../authTypes';

import { styles } from './RegisterScreen.styles';

type RegisterScreenProps = {
  onRegisterSuccess?: (user: AuthUser) => void;
  onLogin: () => void;
};

export function RegisterScreen({
  onRegisterSuccess,
  onLogin,
}: RegisterScreenProps) {
  const form = useRegisterForm();

  async function handleRegister(): Promise<void> {
    Keyboard.dismiss();

    const user = await form.handleSubmit();

    if (user) {
      onRegisterSuccess?.(user);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brandContainer}>
            <Text style={styles.brand}>
              PARADISE
            </Text>

            <Text style={styles.tagline}>
              YOUR STYLE. YOUR RULES.
            </Text>
          </View>

          <View style={styles.header}>
            <Text style={styles.heading}>
              Реєстрація
            </Text>

            <Text style={styles.description}>
              Створіть свій акаунт PARADISE
            </Text>
          </View>

          <View style={styles.form}>
            <AuthInput
              label="Ім’я (необов’язково)"
              placeholder="Введіть ім’я"
              value={form.values.firstName}
              error={form.errors.firstName}
              editable={!form.isSubmitting}
              onChangeText={(value) =>
                form.handleChange('firstName', value)
              }
              onBlur={() =>
                form.handleBlur('firstName')
              }
              autoCapitalize="words"
              autoComplete="given-name"
              maxLength={100}
              returnKeyType="next"
            />

            <AuthInput
              label="Прізвище (необов’язково)"
              placeholder="Введіть прізвище"
              value={form.values.lastName}
              error={form.errors.lastName}
              editable={!form.isSubmitting}
              onChangeText={(value) =>
                form.handleChange('lastName', value)
              }
              onBlur={() =>
                form.handleBlur('lastName')
              }
              autoCapitalize="words"
              autoComplete="family-name"
              maxLength={100}
              returnKeyType="next"
            />

            <AuthInput
              label="Електронна пошта"
              placeholder="example@email.com"
              value={form.values.email}
              error={form.errors.email}
              editable={!form.isSubmitting}
              onChangeText={(value) =>
                form.handleChange('email', value)
              }
              onBlur={() =>
                form.handleBlur('email')
              }
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              maxLength={320}
              returnKeyType="next"
            />

            <AuthInput
              label="Пароль"
              placeholder="Введіть пароль"
              value={form.values.password}
              error={form.errors.password}
              editable={!form.isSubmitting}
              onChangeText={(value) =>
                form.handleChange('password', value)
              }
              onBlur={() =>
                form.handleBlur('password')
              }
              isPassword
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="new-password"
              maxLength={128}
              returnKeyType="next"
            />

            <Text style={styles.passwordHint}>
              Щонайменше 8 символів, одна літера та одна цифра.
            </Text>

            <AuthInput
              label="Підтвердження пароля"
              placeholder="Повторіть пароль"
              value={form.values.confirmPassword}
              error={form.errors.confirmPassword}
              editable={!form.isSubmitting}
              onChangeText={(value) =>
                form.handleChange(
                  'confirmPassword',
                  value,
                )
              }
              onBlur={() =>
                form.handleBlur('confirmPassword')
              }
              isPassword
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="new-password"
              maxLength={128}
              returnKeyType="go"
              onSubmitEditing={() => {
                void handleRegister();
              }}
            />

            {!!form.serverError && (
              <View style={styles.errorContainer}>
                <Text
                  style={styles.errorText}
                  accessibilityLiveRegion="polite"
                >
                  {form.serverError}
                </Text>
              </View>
            )}

            <AuthButton
              title="ЗАРЕЄСТРУВАТИСЯ"
              loading={form.isSubmitting}
              loadingTitle="Реєстрація..."
              onPress={() => {
                void handleRegister();
              }}
            />
          </View>

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>
              Вже маєте акаунт?
            </Text>

            <AuthButton
              title="Увійти"
              variant="ghost"
              disabled={form.isSubmitting}
              onPress={onLogin}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

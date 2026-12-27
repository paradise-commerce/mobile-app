import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthInput } from '../components/AuthInput';
import { AuthButton } from '../components/AuthButton';
import { useLoginForm } from '../hooks/useLoginForm';
import { useAuthNotice } from '../hooks/useAuthNotice';

import type { AuthUser } from '../authTypes';

import { styles } from './LoginScreen.styles';

type LoginScreenProps = {
  isEnteringGuest?: boolean;
  onLoginSuccess?: (user: AuthUser) => void;
  onRegister?: () => void;
  onForgotPassword?: () => void;
  onGuest?: () => void;
  onGoogle?: () => void;
  onApple?: () => void;
};

export function LoginScreen({
  isEnteringGuest = false,
  onLoginSuccess,
  onRegister,
  onForgotPassword,
  onGuest,
  onGoogle,
  onApple,
}: LoginScreenProps) {
  const form = useLoginForm();

  const isBusy = form.isSubmitting || isEnteringGuest;

  const {
    notice,
    dismissNotice,
  } = useAuthNotice();

  async function handleLogin(): Promise<void> {
    if (isEnteringGuest) {
      return;
    }
    Keyboard.dismiss();

    const user = await form.handleSubmit();

    if (user) {
      onLoginSuccess?.(user);
    }
  }

  function showUnavailable(): void {
    Alert.alert(
      'Незабаром',
      'Ця функція ще перебуває в розробці.',
    );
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
              Вхід
            </Text>

            <Text style={styles.description}>
              Увійдіть до свого акаунта
            </Text>
          </View>

          {notice && (
            <View style={styles.noticeContainer}>
              <View style={styles.noticeHeader}>
                <Text style={styles.noticeTitle}>
                  {notice.title}
                </Text>

                <Pressable
                  onPress={dismissNotice}
                  accessibilityRole="button"
                  accessibilityLabel="Закрити повідомлення"
                  hitSlop={8}
                  style={styles.noticeCloseButton}
                >
                  <Text style={styles.noticeCloseText}>
                    ×
                  </Text>
                </Pressable>
              </View>

              <Text
                style={styles.noticeMessage}
                accessibilityLiveRegion="polite"
              >
                {notice.message}
              </Text>
            </View>
          )}

          <View style={styles.form}>
            <AuthInput
              label="Електронна пошта"
              placeholder="example@email.com"
              value={form.email}
              error={form.errors.email}
              editable={!isBusy}
              onChangeText={form.handleEmailChange}
              onBlur={form.handleEmailBlur}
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
              value={form.password}
              error={form.errors.password}
              editable={!isBusy}
              onChangeText={form.handlePasswordChange}
              onBlur={form.handlePasswordBlur}
              isPassword
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="current-password"
              maxLength={128}
              returnKeyType="go"
              onSubmitEditing={() => {
                void handleLogin();
              }}
            />

            <View style={styles.forgotPassword}>
              <AuthButton
                title="Забули пароль?"
                variant="ghost"
                disabled={isBusy}
                onPress={
                  onForgotPassword ?? showUnavailable
                }
              />
            </View>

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
              title="УВІЙТИ"
              loading={form.isSubmitting}
              disabled={isEnteringGuest}
              loadingTitle="Вхід..."
              onPress={() => {
                void handleLogin();
              }}
            />
          </View>

          <View style={styles.separator}>
            <View style={styles.separatorLine} />

            <Text style={styles.separatorText}>
              або
            </Text>

            <View style={styles.separatorLine} />
          </View>

          <View style={styles.socialButtons}>
            <View style={styles.socialButton}>
              <AuthButton
                title="Google"
                variant="secondary"
                disabled={isBusy}
                onPress={onGoogle ?? showUnavailable}
              />
            </View>

            <View style={styles.socialButton}>
              <AuthButton
                title="Apple"
                variant="secondary"
                disabled={isBusy}
                onPress={onApple ?? showUnavailable}
              />
            </View>
          </View>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              Немає акаунта?
            </Text>

            <AuthButton
              title="Зареєструватися"
              variant="ghost"
              disabled={isBusy}
              onPress={onRegister ?? showUnavailable}
            />
          </View>

          <View style={styles.guestContainer}>
            <AuthButton
              title="Продовжити як гість"
              loading={isEnteringGuest}
              loadingTitle="Зачекайте..."
              variant="ghost"
              disabled={isBusy}
              onPress={onGuest ?? showUnavailable}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

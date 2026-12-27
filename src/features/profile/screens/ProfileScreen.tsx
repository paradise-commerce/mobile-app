import { useRef, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import { useTabBarInset } from '@/shared/components/TabBar';

import {
  useGuestSession,
  leaveGuestMode,
} from '@/features/auth';

import { useSignOut } from '../hooks/useSignOut';
import { styles } from './ProfileScreen.styles';

export function ProfileScreen() {
  const router = useRouter();
  const tabBarInset = useTabBarInset();

  const { isGuest } = useGuestSession();

  const [isLeavingGuest, setIsLeavingGuest] =
    useState(false);

  const leavingGuestRef = useRef(false);

  const {
    isSigningOut,
    confirmSignOut,
  } = useSignOut();

  async function handleLeaveGuest(): Promise<void> {
    if (leavingGuestRef.current) {
      return;
    }

    leavingGuestRef.current = true;
    setIsLeavingGuest(true);

    try {
      await leaveGuestMode();
    } catch {
      Alert.alert(
        'Помилка',
        'Не вдалося повністю очистити гостьову сесію.',
      );
    } finally {
      leavingGuestRef.current = false;
      setIsLeavingGuest(false);
    }
  }

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: tabBarInset },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>
          Профіль
        </Text>

        <View style={styles.accountCard}>
          <Text style={styles.accountTitle}>
            {isGuest
              ? 'Гостьовий профіль'
              : 'Мій акаунт'}
          </Text>

          <Text style={styles.accountDescription}>
            {isGuest
              ? 'Увійдіть або створіть акаунт, щоб отримати доступ до персональних можливостей PARADISE.'
              : 'Ви увійшли до свого акаунта PARADISE.'}
          </Text>
        </View>

        {isGuest && (
          <View style={styles.guestActions}>
            <Pressable
              accessibilityRole="button"
              disabled={isLeavingGuest}
              style={({ pressed }) => [
                styles.guestPrimaryButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => {
                router.push('/login');
              }}
            >
              <Text style={styles.guestPrimaryText}>
                УВІЙТИ
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              disabled={isLeavingGuest}
              style={({ pressed }) => [
                styles.guestSecondaryButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => {
                router.push('/register');
              }}
            >
              <Text style={styles.guestSecondaryText}>
                ЗАРЕЄСТРУВАТИСЯ
              </Text>
            </Pressable>
          </View>
        )}

        <View style={styles.actions}>
          <Pressable
            disabled={isSigningOut || isLeavingGuest}
            onPress={
              isGuest
                ? () => {
                    void handleLeaveGuest();
                  }
                : confirmSignOut
            }
            accessibilityRole="button"
            accessibilityState={{
              disabled: isSigningOut || isLeavingGuest,
              busy: isSigningOut || isLeavingGuest,
            }}
            style={({ pressed }) => [
              styles.signOutButton,
              pressed && styles.buttonPressed,
              (isSigningOut || isLeavingGuest) &&
                styles.buttonDisabled,
            ]}
          >
            {(isSigningOut || isLeavingGuest) && (
              <ActivityIndicator
                size="small"
                color="#EF6666"
              />
            )}

            <Text style={styles.signOutText}>
              {isSigningOut || isLeavingGuest
                ? 'Вихід...'
                : isGuest
                  ? 'Завершити гостьову сесію'
                  : 'Вийти з акаунта'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

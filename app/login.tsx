import { useRef, useState } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';

import {
  LoginScreen,
  enterGuestMode,
} from '@/features/auth';

export default function LoginRoute() {
  const router = useRouter();

  const [isEnteringGuest, setIsEnteringGuest] =
    useState(false);

  const enteringGuestRef = useRef(false);

  async function handleGuest(): Promise<void> {
    if (enteringGuestRef.current) {
      return;
    }

    enteringGuestRef.current = true;
    setIsEnteringGuest(true);

    try {
      await enterGuestMode();

      router.replace('/(tabs)');
    } catch {
      Alert.alert(
        'Помилка',
        'Не вдалося розпочати гостьову сесію. Спробуйте ще раз.',
      );
    } finally {
      enteringGuestRef.current = false;
      setIsEnteringGuest(false);
    }
  }

  return (
    <LoginScreen
      isEnteringGuest={isEnteringGuest}
      onRegister={() => {
        router.push('/register');
      }}
      onGuest={() => {
        void handleGuest();
      }}
    />
  );
}

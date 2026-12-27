import { useRef, useState } from 'react';
import { Alert } from 'react-native';

import { signOut } from '@/features/auth';

export function useSignOut() {
  const [isSigningOut, setIsSigningOut] =
    useState(false);

  const signingOutRef = useRef(false);

  async function handleSignOut(): Promise<void> {
    if (signingOutRef.current) {
      return;
    }

    signingOutRef.current = true;
    setIsSigningOut(true);

    try {
      await signOut();
    } catch {
      Alert.alert(
        'Помилка',
        'Не вдалося повністю очистити локальні дані акаунта.',
      );
    } finally {
      signingOutRef.current = false;
      setIsSigningOut(false);
    }
  }

  function confirmSignOut(): void {
    if (signingOutRef.current) {
      return;
    }

    Alert.alert(
      'Вихід з акаунта',
      'Ви впевнені, що хочете вийти з акаунта?',
      [
        {
          text: 'Скасувати',
          style: 'cancel',
        },
        {
          text: 'Вийти',
          style: 'destructive',
          onPress: () => {
            void handleSignOut();
          },
        },
      ],
      {
        cancelable: true,
      },
    );
  }

  return {
    isSigningOut,
    confirmSignOut,
  };
}

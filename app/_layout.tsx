
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { Stack }                      from 'expo-router';
import { StatusBar }                  from 'expo-status-bar';
import { useEffect, useState }        from 'react';
import { SafeAreaProvider }           from 'react-native-safe-area-context';
import * as SplashScreen              from 'expo-splash-screen';

import {
  useFonts,
  Antonio_400Regular,
  Antonio_500Medium,
  Antonio_600SemiBold,
  Antonio_700Bold,
} from '@expo-google-fonts/antonio';

import {
  hydrateAuthToken,
  QUERY_CACHE_MAX_AGE,
  queryClient,
  queryPersister,
  subscribeFocusManager,
} from '@/shared/api';

import {
  isOnboardingCompleted,
  subscribeOnboarding,
} from '@/features/onboarding';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Antonio_400Regular,
    Antonio_500Medium,
    Antonio_600SemiBold,
    Antonio_700Bold,
  });

  const [isAuthReady, setIsAuthReady] = useState(false);

  const [onboardingCompleted, setOnboardingCompleted] =
    useState<boolean | null>(null);

  useEffect(() => {
    hydrateAuthToken().finally(() => {
      setIsAuthReady(true);
    });
  }, []);

  useEffect(() => {
    return subscribeFocusManager();
  }, []);

  useEffect(() => {
    let active = true;

    const unsubscribe = subscribeOnboarding((completed) => {
      if (active) {
        setOnboardingCompleted(completed);
      }
    });

    isOnboardingCompleted()
      .then((completed) => {
        if (active) {
          setOnboardingCompleted(completed);
        }
      })
      .catch(() => {
        if (active) {
          setOnboardingCompleted(false);
        }
      });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const isReady =
    isAuthReady &&
    (fontsLoaded || !!fontError) &&
    onboardingCompleted !== null;

  useEffect(() => {
    if (isReady) {
      void SplashScreen.hideAsync();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{
          persister: queryPersister,
          maxAge: QUERY_CACHE_MAX_AGE,
          buster: '1.0.0',
        }}
      >
        <StatusBar
          style={onboardingCompleted ? 'auto' : 'light'}
        />

        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={onboardingCompleted === false}>
            <Stack.Screen
              name="onboarding"
              options={{
                gestureEnabled: false,
                animation: 'none',
              }}
            />
          </Stack.Protected>

          <Stack.Protected guard={onboardingCompleted === true}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="+not-found" />
          </Stack.Protected>
        </Stack>
      </PersistQueryClientProvider>
    </SafeAreaProvider>
  );
}

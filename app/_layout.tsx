import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';

import {
  useFonts,
  Antonio_400Regular,
  Antonio_500Medium,
  Antonio_600SemiBold,
  Antonio_700Bold,
} from '@expo-google-fonts/antonio';

import {
  hydrateSession,
  getCurrentSession,
  subscribeSession,
  ensureValidAccessToken,
  setAccessTokenProvider,
  QUERY_CACHE_MAX_AGE,
  QUERY_CACHE_BUSTER,
  queryClient,
  queryPersister,
  shouldPersistQuery,
  subscribeFocusManager,
} from '@/shared/api';

import {
  isOnboardingCompleted,
  subscribeOnboarding,
} from '@/features/onboarding';

import { colors } from '@/shared/theme';

void SplashScreen.preventAutoHideAsync();

setAccessTokenProvider(ensureValidAccessToken);

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Antonio_400Regular,
    Antonio_500Medium,
    Antonio_600SemiBold,
    Antonio_700Bold,
  });

  const [isAuthReady, setIsAuthReady] =
    useState(false);

  const [isAuthenticated, setIsAuthenticated] =
    useState(() => getCurrentSession() !== null);

  const [onboardingCompleted, setOnboardingCompleted] =
    useState<boolean | null>(null);

  useEffect(() => {
    let active = true;

    const unsubscribe = subscribeSession((session) => {
      if (active) {
        setIsAuthenticated(session !== null);
      }
    });

    hydrateSession()
      .catch(() => {
        console.warn('Не вдалося відновити сесію.');
      })
      .finally(() => {
        if (active) {
          setIsAuthenticated(
            getCurrentSession() !== null,
          );

          setIsAuthReady(true);
        }
      });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    return subscribeFocusManager();
  }, []);

  useEffect(() => {
    let active = true;

    const unsubscribe = subscribeOnboarding(
      (completed) => {
        if (active) {
          setOnboardingCompleted(completed);
        }
      },
    );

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
      <StatusBar style="light" />

      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{
          persister: queryPersister,
          maxAge: QUERY_CACHE_MAX_AGE,
          buster: QUERY_CACHE_BUSTER,
          dehydrateOptions: {
            shouldDehydrateQuery: shouldPersistQuery,
            shouldDehydrateMutation: () => false,
          },
        }}
      >
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: colors.deepBlack,
            },
          }}
        >
          <Stack.Protected
            guard={onboardingCompleted === false}
          >
            <Stack.Screen
              name="onboarding"
              options={{
                gestureEnabled: false,
                animation: 'none',
              }}
            />
          </Stack.Protected>

          <Stack.Protected
            guard={
              onboardingCompleted === true &&
              !isAuthenticated
            }
          >
            <Stack.Screen
              name="login"
              options={{
                gestureEnabled: false,
                animation: 'none',
              }}
            />
          </Stack.Protected>

          <Stack.Protected
            guard={
              onboardingCompleted === true &&
              isAuthenticated
            }
          >
            <Stack.Screen name="(tabs)" />

            <Stack.Screen name="product/[idOrSlug]" />
          </Stack.Protected>

          <Stack.Screen name="+not-found" />
        </Stack>
      </PersistQueryClientProvider>
    </SafeAreaProvider>
  );
}

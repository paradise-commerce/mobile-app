import { useEffect, useState }        from 'react';
import { AppState }                   from 'react-native';
import { Stack }                      from 'expo-router';
import { StatusBar }                  from 'expo-status-bar';
import { SafeAreaProvider }           from 'react-native-safe-area-context';
import * as SplashScreen              from 'expo-splash-screen';
import * as SystemUI                  from 'expo-system-ui';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { colors }                     from '@/shared/theme';
import { synchronizeCart }            from '@/features/cart';

import {
  useFonts,
  Antonio_400Regular,
  Antonio_500Medium,
  Antonio_600SemiBold,
  Antonio_700Bold,
} from '@expo-google-fonts/antonio';

import {
  Roboto_400Regular,
  Roboto_700Bold,
} from '@expo-google-fonts/roboto';

import {
  hydrateSession,
  getCurrentSession,
  subscribeSession,
  hydrateGuestSession,
  getCurrentGuestSession,
  subscribeGuestSession,
  destroyGuestSession,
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

void SplashScreen.preventAutoHideAsync();
void SystemUI.setBackgroundColorAsync(colors.deepBlack);

setAccessTokenProvider(ensureValidAccessToken);

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Antonio_400Regular,
    Antonio_500Medium,
    Antonio_600SemiBold,
    Antonio_700Bold,
    Roboto_400Regular,
    Roboto_700Bold,
  });

  const [isAuthReady, setIsAuthReady] =
    useState(false);

  const [isAuthenticated, setIsAuthenticated] =
    useState(() => getCurrentSession() !== null);

  const [guestSession, setGuestSession] =
    useState(getCurrentGuestSession);

  const [onboardingCompleted, setOnboardingCompleted] =
    useState<boolean | null>(null);

  useEffect(() => {
    let active = true;

    const unsubscribeAuth = subscribeSession(
      (session) => {
        if (active) {
          setIsAuthenticated(session !== null);
        }
      },
    );

    const unsubscribeGuest = subscribeGuestSession(
      (session) => {
        if (active) {
          setGuestSession(session);
        }
      },
    );

    async function initializeSessions(): Promise<void> {
      try {
        await hydrateSession();
      } catch {
        console.warn('Не вдалося відновити сесію.');
      }

      try {
        await hydrateGuestSession();

        if (getCurrentSession()) {
          await destroyGuestSession();
        }
      } catch {
        console.warn(
          'Не вдалося відновити гостьову сесію.',
        );
      }

      if (active) {
        setIsAuthenticated(
          getCurrentSession() !== null,
        );

        setGuestSession(getCurrentGuestSession());

        setIsAuthReady(true);
      }
    }

    void initializeSessions();

    return () => {
      active = false;
      unsubscribeAuth();
      unsubscribeGuest();
    };
  }, []);

  useEffect(() => {
    if (!guestSession) {
      return;
    }

    function checkExpiration(): void {
      if (!getCurrentGuestSession()) {
        void destroyGuestSession().catch(() => {
          console.warn(
            'Не вдалося очистити гостьову сесію.',
          );
        });
      }
    }

    const timer = setInterval(
      checkExpiration,
      60_000,
    );

    checkExpiration();

    const subscription = AppState.addEventListener(
      'change',
      (state) => {
        if (state === 'active') {
          checkExpiration();
        }
      },
    );

    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, [guestSession]);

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

  useEffect(() => {
    if (!isAuthReady) {
      return;
    }

    let identity = '';

    function sync(): void {
      const auth = getCurrentSession();
      const guest = getCurrentGuestSession();

      const nextIdentity = auth
        ? `user:${auth.userId ?? auth.refreshToken}`
        : guest
          ? `guest:${guest.guestSessionId}`
          : 'none';

      if (nextIdentity === identity) {
        return;
      }

      identity = nextIdentity;
      void synchronizeCart();
    }

    const unsubscribeAuth = subscribeSession(sync);
    const unsubscribeGuest = subscribeGuestSession(sync);

    sync();

    return () => {
      unsubscribeAuth();
      unsubscribeGuest();
    };
  }, [isAuthReady]);

  const canAccessShop =
    isAuthenticated || guestSession !== null;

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
            guard={!onboardingCompleted}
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
              onboardingCompleted &&
              canAccessShop
            }
          >
            <Stack.Screen name="(tabs)" />

            <Stack.Screen
              name="product/[idOrSlug]"
              options={{
                presentation: 'transparentModal',
              }}
            />

            <Stack.Screen
              name="gift-card/index"
              options={{
                presentation: 'transparentModal',
              }}
            />

            <Stack.Screen
              name="gift-card/checkout"
              options={{
                presentation: 'transparentModal',
              }}
            />
          </Stack.Protected>

          <Stack.Protected
            guard={
              onboardingCompleted &&
              !isAuthenticated
            }
          >
            <Stack.Screen
              name="login"
              options={{
                gestureEnabled: guestSession !== null,
                animation: 'none',
              }}
            />

            <Stack.Screen
              name="register"
              options={{
                animation: 'slide_from_right',
              }}
            />
          </Stack.Protected>

          <Stack.Screen name="+not-found" />
        </Stack>
      </PersistQueryClientProvider>
    </SafeAreaProvider>
  );
}

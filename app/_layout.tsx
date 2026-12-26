import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { Stack }                      from 'expo-router';
import { StatusBar }                  from 'expo-status-bar';
import { useEffect, useState }        from 'react';
import { SafeAreaProvider }           from 'react-native-safe-area-context';
import * as SplashScreen              from 'expo-splash-screen';
import { colors }                     from "@/shared/theme";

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

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Antonio_400Regular,
    Antonio_500Medium,
    Antonio_600SemiBold,
    Antonio_700Bold,
  });

  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    hydrateAuthToken().finally(() => {
      setIsAuthReady(true);
    });
  }, []);

  useEffect(() => {
    return subscribeFocusManager();
  }, []);

  useEffect(() => {
    if ((fontsLoaded || fontError) && isAuthReady) {
      SplashScreen.hideAsync();
    }
  }, [isAuthReady, fontsLoaded, fontError]);

  if (!isAuthReady || (!fontsLoaded && !fontError)) {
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
          buster: '1.0.0',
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
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="product/[idOrSlug]" />
          <Stack.Screen name="+not-found" />
        </Stack>
      </PersistQueryClientProvider>
    </SafeAreaProvider>
  );
}

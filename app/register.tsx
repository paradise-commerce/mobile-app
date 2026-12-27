import { useRouter } from 'expo-router';

import { RegisterScreen } from '@/features/auth';

export default function RegisterRoute() {
  const router = useRouter();

  function handleLogin(): void {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/login');
  }

  return (
    <RegisterScreen
      onLogin={handleLogin}
    />
  );
}

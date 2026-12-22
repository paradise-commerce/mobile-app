
import { appStorage } from '@/shared/storage';

const ONBOARDING_KEY = 'paradise:onboarding:completed';

type OnboardingListener = (completed: boolean) => void;

const listeners = new Set<OnboardingListener>();

export async function isOnboardingCompleted(): Promise<boolean> {
  const value = await appStorage.getItem(ONBOARDING_KEY);

  return value === 'true';
}

export function subscribeOnboarding(
  listener: OnboardingListener,
): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export async function completeOnboarding(): Promise<void> {
  await appStorage.setItem(ONBOARDING_KEY, 'true');

  listeners.forEach((listener) => listener(true));
}

export async function resetOnboarding(): Promise<void> {
  await appStorage.removeItem(ONBOARDING_KEY);

  listeners.forEach((listener) => listener(false));
}

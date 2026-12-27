import * as SecureStore from 'expo-secure-store';

import type { components } from './schema';

export type GuestSession =
  components['schemas']['GuestSessionResponse'];

const GUEST_SESSION_KEY = 'paradise_guest_session';

export function isGuestSessionValid(
  value: unknown,
): value is GuestSession {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const session = value as Partial<GuestSession>;

  return (
    typeof session.guestSessionId === 'string' &&
    session.guestSessionId.length > 0 &&
    typeof session.guestToken === 'string' &&
    session.guestToken.length > 0 &&
    typeof session.expiresAtUtc === 'string' &&
    Date.parse(session.expiresAtUtc) > Date.now()
  );
}

export async function readGuestSession(): Promise<GuestSession | null> {
  const raw = await SecureStore.getItemAsync(
    GUEST_SESSION_KEY,
  );

  if (!raw) {
    return null;
  }

  let session: unknown;

  try {
    session = JSON.parse(raw);
  } catch {
    await clearGuestSession();
    return null;
  }

  if (!isGuestSessionValid(session)) {
    await clearGuestSession();
    return null;
  }

  return session;
}

export async function saveGuestSession(
  session: GuestSession,
): Promise<void> {
  if (!isGuestSessionValid(session)) {
    throw new Error('Invalid guest session.');
  }

  await SecureStore.setItemAsync(
    GUEST_SESSION_KEY,
    JSON.stringify(session),
  );
}

export async function clearGuestSession(): Promise<void> {
  await SecureStore.deleteItemAsync(
    GUEST_SESSION_KEY,
  );
}

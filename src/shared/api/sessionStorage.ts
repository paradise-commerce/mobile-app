import * as SecureStore from 'expo-secure-store';
import type { components } from './schema';

const SESSION_STORAGE_KEY = 'paradise_auth_session';

type AuthResponse = components['schemas']['AuthResponse'];

export type AuthSession = Pick<
  AuthResponse,
  | 'accessToken'
  | 'accessTokenExpiresAtUtc'
  | 'refreshToken'
  | 'refreshTokenExpiresAtUtc'
  | 'tokenType'
> & { userId?: string };

function isValidSession(value: unknown): value is AuthSession {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const session = value as Partial<AuthSession>;

  return (
    typeof session.accessToken === 'string' &&
    session.accessToken.length > 0 &&
    typeof session.refreshToken === 'string' &&
    session.refreshToken.length > 0 &&
    typeof session.accessTokenExpiresAtUtc === 'string' &&
    Number.isFinite(Date.parse(session.accessTokenExpiresAtUtc)) &&
    typeof session.refreshTokenExpiresAtUtc === 'string' &&
    Number.isFinite(Date.parse(session.refreshTokenExpiresAtUtc)) &&
    typeof session.tokenType === 'string' &&
    session.tokenType.toLowerCase() === 'bearer'
  );
}

export function createAuthSession(
  response: AuthResponse,
): AuthSession {
  return {
    accessToken: response.accessToken,
    accessTokenExpiresAtUtc: response.accessTokenExpiresAtUtc,
    refreshToken: response.refreshToken,
    refreshTokenExpiresAtUtc: response.refreshTokenExpiresAtUtc,
    tokenType: response.tokenType,
    userId: response.user.id,
  };
}

export async function saveAuthSession(
  session: AuthSession,
): Promise<void> {
  if (!(await SecureStore.isAvailableAsync())) {
    throw new Error('Захищене сховище недоступне.');
  }

  if (!isValidSession(session)) {
    throw new Error('Некоректні дані сесії.');
  }

  await SecureStore.setItemAsync(
    SESSION_STORAGE_KEY,
    JSON.stringify(session),
  );
}

export async function readAuthSession(): Promise<AuthSession | null> {
  if (!(await SecureStore.isAvailableAsync())) {
    return null;
  }

  const storedSession = await SecureStore.getItemAsync(
    SESSION_STORAGE_KEY,
  );

  if (!storedSession) {
    return null;
  }

  let parsedSession: unknown;

  try {
    parsedSession = JSON.parse(storedSession);
  } catch {
    await clearAuthSession();
    return null;
  }

  if (!isValidSession(parsedSession)) {
    await clearAuthSession();
    return null;
  }

  return parsedSession;
}

export async function clearAuthSession(): Promise<void> {
  if (await SecureStore.isAvailableAsync()) {
    await SecureStore.deleteItemAsync(SESSION_STORAGE_KEY);
  }
}

export function isAccessTokenExpired(
  session: AuthSession,
  bufferMs = 30_000,
): boolean {
  return (
    Date.parse(session.accessTokenExpiresAtUtc) <=
    Date.now() + bufferMs
  );
}

export function isRefreshTokenExpired(
  session: AuthSession,
): boolean {
  return (
    Date.parse(session.refreshTokenExpiresAtUtc) <= Date.now()
  );
}

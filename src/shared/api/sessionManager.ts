import { setAuthToken } from './client';

import {
  clearAuthSession,
  createAuthSession,
  isAccessTokenExpired,
  isRefreshTokenExpired,
  readAuthSession,
  saveAuthSession,
  type AuthSession,
} from './sessionStorage';

import type { components } from './schema';

type AuthResponse = components['schemas']['AuthResponse'];

type SessionListener = (session: AuthSession | null) => void;

let currentSession: AuthSession | null = null;

let hydrationPromise: Promise<AuthSession | null> | null = null;

let sessionRevision = 0;

let operationQueue: Promise<void> = Promise.resolve();

const listeners = new Set<SessionListener>();

function enqueueOperation<T>(
  operation: () => Promise<T>,
): Promise<T> {
  const result = operationQueue.then(operation);

  operationQueue = result.then(
    () => undefined,
    () => undefined,
  );

  return result;
}

function updateSession(session: AuthSession | null): void {
  currentSession = session;

  sessionRevision += 1;

  setAuthToken(
    session && !isAccessTokenExpired(session)
      ? session.accessToken
      : null,
  );

  for (const listener of listeners) {
    listener(session);
  }
}

export function getCurrentSession(): AuthSession | null {
  return currentSession;
}

export function getSessionRevision(): number {
  return sessionRevision;
}

export function subscribeSession(
  listener: SessionListener,
): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function hydrateSession(): Promise<AuthSession | null> {
  if (!hydrationPromise) {
    hydrationPromise = enqueueOperation(async () => {
      const session = await readAuthSession();

      if (!session) {
        updateSession(null);
        return null;
      }

      if (isRefreshTokenExpired(session)) {
        await clearAuthSession();
        updateSession(null);
        return null;
      }

      updateSession(session);

      return session;
    }).catch((error: unknown) => {
      hydrationPromise = null;
      throw error;
    });
  }

  return hydrationPromise;
}

export function establishSession(
  response: AuthResponse,
): Promise<AuthSession> {
  return enqueueOperation(async () => {
    const session = createAuthSession(response);

    await saveAuthSession(session);

    updateSession(session);

    hydrationPromise = Promise.resolve(session);

    return session;
  });
}

export function replaceSessionIfCurrent(
  response: AuthResponse,
  expectedRevision: number,
): Promise<AuthSession | null> {
  return enqueueOperation(async () => {
    if (sessionRevision !== expectedRevision) {
      return null;
    }

    const session = createAuthSession(response);

    await saveAuthSession(session);

    updateSession(session);

    hydrationPromise = Promise.resolve(session);

    return session;
  });
}

export function destroySession(
  expectedRevision?: number,
): Promise<void> {
  return enqueueOperation(async () => {
    if (
      expectedRevision !== undefined &&
      sessionRevision !== expectedRevision
    ) {
      return;
    }

    updateSession(null);

    hydrationPromise = Promise.resolve(null);

    await clearAuthSession();
  });
}
import {
  readGuestSession,
  saveGuestSession,
  clearGuestSession,
  isGuestSessionValid,
  type GuestSession,
} from './guestStorage';

type GuestListener =
  (session: GuestSession | null) => void;

let currentGuestSession: GuestSession | null = null;

let hydrationPromise:
  Promise<GuestSession | null> | null = null;

let operationQueue: Promise<void> = Promise.resolve();

const listeners = new Set<GuestListener>();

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

function updateGuestSession(
  session: GuestSession | null,
): void {
  currentGuestSession = session;

  for (const listener of listeners) {
    listener(session);
  }
}

export function getCurrentGuestSession(): GuestSession | null {
  return isGuestSessionValid(currentGuestSession)
    ? currentGuestSession
    : null;
}

export function getGuestToken(): string | null {
  return getCurrentGuestSession()?.guestToken ?? null;
}

export function subscribeGuestSession(
  listener: GuestListener,
): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function hydrateGuestSession(): Promise<GuestSession | null> {
  if (!hydrationPromise) {
    hydrationPromise = enqueueOperation(async () => {
      const session = await readGuestSession();

      updateGuestSession(session);

      return session;
    }).catch((error: unknown) => {
      hydrationPromise = null;
      throw error;
    });
  }

  return hydrationPromise;
}

export function establishGuestSession(
  session: GuestSession,
): Promise<GuestSession> {
  return enqueueOperation(async () => {
    await saveGuestSession(session);

    updateGuestSession(session);

    hydrationPromise = Promise.resolve(session);

    return session;
  });
}

export function destroyGuestSession(): Promise<void> {
  return enqueueOperation(async () => {
    updateGuestSession(null);

    hydrationPromise = Promise.resolve(null);

    await clearGuestSession();
  });
}

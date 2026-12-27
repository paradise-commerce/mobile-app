import {
  clearPersistedQueryCache,
  clearSessionQueryCache,
  destroyGuestSession,
  establishGuestSession,
  getCurrentGuestSession,
  getCurrentSession,
} from '@/shared/api';

import { createGuestSession } from '../api/guestApi';
import { enqueueAuthOperation } from './authService';

import type { GuestSession } from '../authTypes';

export function enterGuestMode(): Promise<GuestSession> {
  return enqueueAuthOperation(async () => {
    if (getCurrentSession()) {
      throw new Error('Authenticated session already exists.');
    }

    const existing = getCurrentGuestSession();

    if (existing) {
      return existing;
    }

    const session = await createGuestSession();

    await clearSessionQueryCache();
    await clearPersistedQueryCache();

    return establishGuestSession(session);
  });
}

export function leaveGuestMode(): Promise<void> {
  return enqueueAuthOperation(async () => {
    try {
      await destroyGuestSession();
    } finally {
      await clearSessionQueryCache();
      await clearPersistedQueryCache();
    }
  });
}

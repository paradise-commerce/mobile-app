import {
  clearPersistedQueryCache,
  clearSessionQueryCache,
  destroySession,
  establishSession,
  getCurrentSession,
  getGuestToken,
  destroyGuestSession,
} from '@/shared/api';

import * as authApi from '../api/authApi';

import { setAuthNotice } from './authNotice';

import type {
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from '../authTypes';

let authOperationQueue: Promise<void> = Promise.resolve();

export function enqueueAuthOperation<T>(
  operation: () => Promise<T>,
): Promise<T> {
  const result = authOperationQueue.then(operation);

  authOperationQueue = result.then(
    () => undefined,
    () => undefined,
  );

  return result;
}

async function clearUserData(): Promise<void> {
  await clearSessionQueryCache();
  await clearPersistedQueryCache();
}

async function completeAuthentication(
  response: AuthResponse,
): Promise<AuthUser> {
  await clearUserData();
  await establishSession(response);

  try {
    await destroyGuestSession();
  } catch {
    console.warn(
      'Не вдалося очистити збережену гостьову сесію.',
    );
  }

  return response.user;
}

export function signIn(
  request: LoginRequest,
): Promise<AuthUser> {
  return enqueueAuthOperation(async () => {
    const response = await authApi.login({
      ...request,
      guestToken: getGuestToken() ?? request.guestToken,
    });

    return completeAuthentication(response);
  });
}

export function signUp(
  request: RegisterRequest,
): Promise<AuthUser> {
  return enqueueAuthOperation(async () => {
    const response = await authApi.register({
      ...request,
      guestToken: getGuestToken() ?? request.guestToken,
    });

    return completeAuthentication(response);
  });
}

export function signOut(): Promise<void> {
  return enqueueAuthOperation(async () => {
    const session = getCurrentSession();

    try {
      if (session) {
        await authApi.logout({
          refreshToken: session.refreshToken,
          revokeAllSessions: false,
        });
      }
    } catch {
      setAuthNotice({
        title: 'Увага',
        message:
          'Не вдалося підтвердити завершення сесії на сервері.',
      });
    } finally {
      try {
        await destroyGuestSession();
      } finally {
        try {
          await destroySession();
        } finally {
          await clearUserData();
        }
      }
    }
  });
}

export function signOutEverywhere(): Promise<void> {
  return enqueueAuthOperation(async () => {
    await authApi.logoutAll();

    try {
      await destroyGuestSession();
    } finally {
      try {
        await destroySession();
      } finally {
        await clearUserData();
      }
    }
  });
}

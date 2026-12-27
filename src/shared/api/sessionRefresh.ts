
import { fetchClient } from './client';

import {
  destroySession,
  getCurrentSession,
  getSessionRevision,
  replaceSessionIfCurrent,
} from './sessionManager';

import {
  isAccessTokenExpired,
  isRefreshTokenExpired,
  type AuthSession,
} from './sessionStorage';

type RefreshOperation = {
  revision: number;
  promise: Promise<AuthSession | null>;
};

let refreshOperation: RefreshOperation | null = null;

async function performRefresh(
  session: AuthSession,
  revision: number,
): Promise<AuthSession | null> {
  if (isRefreshTokenExpired(session)) {
    await destroySession(revision);
    return null;
  }

  const { data, response } = await fetchClient.POST(
    '/api/auth/refresh',
    {
      body: {
        refreshToken: session.refreshToken,
      },
    },
  );

  if (getSessionRevision() !== revision) {
    return null;
  }

  if (response.status === 401 || response.status === 403) {
    await destroySession(revision);
    return null;
  }

  if (!response.ok || !data) {
    throw new Error('Не вдалося оновити сесію.');
  }

  return replaceSessionIfCurrent(data, revision);
}

export function refreshSession(): Promise<AuthSession | null> {
  const session = getCurrentSession();

  if (!session) {
    return Promise.resolve(null);
  }

  const revision = getSessionRevision();

  if (refreshOperation?.revision === revision) {
    return refreshOperation.promise;
  }

  const promise = performRefresh(session, revision).finally(() => {
    if (refreshOperation?.promise === promise) {
      refreshOperation = null;
    }
  });

  refreshOperation = {
    revision,
    promise,
  };

  return promise;
}

export async function ensureValidAccessToken(): Promise<string | null> {
  const session = getCurrentSession();

  if (!session) {
    return null;
  }

  if (isRefreshTokenExpired(session)) {
    await destroySession(getSessionRevision());
    return null;
  }

  if (!isAccessTokenExpired(session)) {
    return session.accessToken;
  }

  const refreshedSession = await refreshSession();

  return refreshedSession?.accessToken ?? null;
}
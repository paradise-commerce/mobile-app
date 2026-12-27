import {
  fetchClient,
  getApiErrorMessage,
} from '@/shared/api';

import type {
  GuestSession,
  GuestMergeSummary,
} from '../authTypes';

export async function createGuestSession(): Promise<GuestSession> {
  const { data, error, response } =
    await fetchClient.POST('/api/auth/guest');

  if (!response.ok || !data) {
    throw new Error(getApiErrorMessage(error));
  }

  return data;
}

export async function mergeGuestSession(
  guestToken: string,
): Promise<GuestMergeSummary> {
  const { data, error, response } =
    await fetchClient.POST(
      '/api/auth/guest/merge',
      {
        body: {
          guestToken,
        },
      },
    );

  if (!response.ok || !data) {
    throw new Error(getApiErrorMessage(error));
  }

  return data;
}

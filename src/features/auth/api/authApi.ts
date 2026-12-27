import {
  fetchClient,
  getApiErrorMessage,
} from '@/shared/api';

import type {
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
  LogoutRequest,
  ChangePasswordRequest,
} from '../authTypes';

export async function register(
  request: RegisterRequest,
): Promise<AuthResponse> {
  const { data, error, response } = await fetchClient.POST(
    '/api/auth/register',
    {
      body: request,
    },
  );

  if (!response.ok || !data) {
    throw new Error(
      getApiErrorMessage(error),
    );
  }

  return data;
}

export async function login(
  request: LoginRequest,
): Promise<AuthResponse> {
  const { data, error, response } = await fetchClient.POST(
    '/api/auth/login',
    {
      body: request,
    },
  );

  if (!response.ok || !data) {
    throw new Error(
      getApiErrorMessage(error),
    );
  }

  return data;
}

export async function getCurrentUser(): Promise<AuthUser> {
  const { data, error, response } = await fetchClient.GET(
    '/api/auth/me',
  );

  if (!response.ok || !data) {
    throw new Error(
      getApiErrorMessage(error),
    );
  }

  return data;
}

export async function logout(
  request: LogoutRequest,
): Promise<void> {
  const { error, response } = await fetchClient.POST(
    '/api/auth/logout',
    {
      body: request,
    },
  );

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(error),
    );
  }
}

export async function logoutAll(): Promise<void> {
  const { error, response } = await fetchClient.POST(
    '/api/auth/logout-all',
  );

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(error),
    );
  }
}

export async function changePassword(
  request: ChangePasswordRequest,
): Promise<void> {
  const { error, response } = await fetchClient.POST(
    '/api/auth/change-password',
    {
      body: request,
    },
  );

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(error),
    );
  }
}

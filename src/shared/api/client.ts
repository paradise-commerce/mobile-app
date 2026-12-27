import createFetchClient, { type Middleware } from 'openapi-fetch';
import createClient from 'openapi-react-query';
import type { paths } from './schema';

const DEFAULT_API_URL = 'http://10.0.2.2:5095';

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '') ||
  DEFAULT_API_URL;

type AccessTokenProvider = () => Promise<string | null>;

let inMemoryAuthToken: string | null = null;

let accessTokenProvider: AccessTokenProvider | null = null;

const AUTH_REFRESH_EXCLUDED_PATHS = new Set<string>([
  '/api/auth/register',
  '/api/auth/login',
  '/api/auth/oauth/google',
  '/api/auth/oauth/apple',
  '/api/auth/refresh',
  '/api/auth/guest',
  '/api/auth/logout',
]);

export function getAuthToken(): string | null {
  return inMemoryAuthToken;
}

export function setAuthToken(token: string | null): void {
  inMemoryAuthToken = token;
}

export function setAccessTokenProvider(
  provider: AccessTokenProvider | null,
): void {
  accessTokenProvider = provider;
}

const localizationMiddleware: Middleware = {
  async onRequest({ request }) {
    if (!request.headers.has('Accept-Language')) {
      request.headers.set('Accept-Language', 'uk-UA');
    }

    return request;
  }
};

const loggerMiddleware: Middleware = {
  async onRequest({ request }) {
    console.log('>>> API REQUEST:', request.method, request.url);
    return request;
  },
  async onResponse({ request, response }) {
    console.log('<<< API RESPONSE:', response.status, request.url);
  },
};

const authMiddleware: Middleware = {
  async onRequest({ request, schemaPath }) {
    if (request.headers.has('Authorization')) {
      return request;
    }

    if (AUTH_REFRESH_EXCLUDED_PATHS.has(schemaPath)) {
      return request;
    }

    const token = accessTokenProvider
      ? await accessTokenProvider()
      : inMemoryAuthToken;

    if (token) {
      request.headers.set(
        'Authorization',
        `Bearer ${token}`,
      );
    }

    return request;
  },
};

export const fetchClient = createFetchClient<paths>({
  baseUrl: API_BASE_URL,
  headers: {
    Accept: 'application/json',
  },
});

fetchClient.use(localizationMiddleware);
fetchClient.use(loggerMiddleware);
fetchClient.use(authMiddleware);

export const $api = createClient(fetchClient);
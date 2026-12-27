export {
  $api,
  API_BASE_URL,
  fetchClient,
  getAuthToken,
  setAuthToken,
  setAccessTokenProvider,
} from './client';

export {
  getApiErrorMessage,
  isProblemDetails,
  type ProblemDetails,
} from './problemDetails';

export {
  QUERY_CACHE_MAX_AGE,
  QUERY_CACHE_STORAGE_KEY,
  QUERY_CACHE_BUSTER,
  queryPersister,
  shouldPersistQuery,
  clearPersistedQueryCache,
} from './queryPersister';

export {
  queryClient,
  subscribeFocusManager,
  clearSessionQueryCache,
} from './queryClient';

export {
  getCurrentSession,
  getSessionRevision,
  subscribeSession,
  hydrateSession,
  establishSession,
  destroySession,
} from './sessionManager';

export {
  refreshSession,
  ensureValidAccessToken,
} from './sessionRefresh';

export {
  type AuthSession,
} from './sessionStorage';

export type {
  components,
  operations,
  paths,
} from './schema';

export {
  getCurrentGuestSession,
  getGuestToken,
  subscribeGuestSession,
  hydrateGuestSession,
  establishGuestSession,
  destroyGuestSession,
} from './guestSessionManager';

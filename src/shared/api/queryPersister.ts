import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import type { Query } from '@tanstack/react-query';

import { appStorage } from '../storage';

export const QUERY_CACHE_STORAGE_KEY =
  'REACT_QUERY_OFFLINE_CACHE';

export const QUERY_CACHE_MAX_AGE =
  1000 * 60 * 60 * 24;

export const QUERY_CACHE_BUSTER = '2.0.0';

export const queryPersister = createAsyncStoragePersister({
  storage: appStorage,
  key: QUERY_CACHE_STORAGE_KEY,
  throttleTime: 1000,
});

export function shouldPersistQuery(query: Query): boolean {
  return (
    query.state.status === 'success' &&
    query.meta?.persist === true
  );
}

export async function clearPersistedQueryCache(): Promise<void> {
  await queryPersister.removeClient();
}

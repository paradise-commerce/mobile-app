import { appStorage } from '@/shared/storage';

const RECENT_SEARCHES_KEY = 'paradise:search:recent';
const MAX_RECENT_SEARCHES = 8;

function normalizeQuery(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

export async function loadRecentSearches(): Promise<string[]> {
  try {
    const raw = await appStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter((item): item is string => typeof item === 'string')
      .map(normalizeQuery)
      .filter(Boolean)
      .slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

export async function saveRecentSearches(items: string[]): Promise<void> {
  await appStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(items));
}

export function addRecentSearchItem(
  current: string[],
  rawQuery: string,
): string[] {
  const normalized = normalizeQuery(rawQuery);
  if (!normalized) {
    return current;
  }

  const lower = normalized.toLowerCase();
  const deduped = current.filter((item) => item.toLowerCase() !== lower);

  return [normalized, ...deduped].slice(0, MAX_RECENT_SEARCHES);
}

export function removeRecentSearchItem(
  current: string[],
  target: string,
): string[] {
  const lower = target.toLowerCase();
  return current.filter((item) => item.toLowerCase() !== lower);
}

export async function clearRecentSearchesStorage(): Promise<void> {
  await appStorage.removeItem(RECENT_SEARCHES_KEY);
}

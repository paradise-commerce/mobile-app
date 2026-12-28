export function normalizeParam(value?: string | string[]): string | null {
  if (typeof value === 'string' && value.length > 0) {
    return value;
  }

  if (Array.isArray(value) && value.length > 0 && value[0]) {
    return value[0];
  }

  return null;
}

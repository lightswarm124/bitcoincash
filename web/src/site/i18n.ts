export type TranslationMessages = Record<string, unknown>;

export function getMessage(messages: TranslationMessages, path: string, fallback = ''): string {
  const value = resolvePath(messages, path);

  return typeof value === 'string' ? value : fallback;
}

export function getArray(messages: TranslationMessages, path: string): string[] {
  const value = resolvePath(messages, path);

  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

export function getObjectArray<T extends object>(messages: TranslationMessages, path: string): T[] {
  const value = resolvePath(messages, path);

  return Array.isArray(value) ? value.filter((item): item is T => Boolean(item) && typeof item === 'object') : [];
}

export function getObject<T extends object>(messages: TranslationMessages, path: string): T | undefined {
  const value = resolvePath(messages, path);

  return value && typeof value === 'object' && !Array.isArray(value) ? (value as T) : undefined;
}

export function resolvePath(input: unknown, path: string): unknown {
  let current: unknown = input;

  for (const segment of path.split('.')) {
    if (!current || typeof current !== 'object') {
      return undefined;
    }

    current = (current as Record<string, unknown>)[segment];
  }

  return current;
}

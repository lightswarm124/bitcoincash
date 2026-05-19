import { readFile } from 'node:fs/promises';
import { parse } from 'yaml';
import type { TranslationMessages } from './i18n';

export async function loadTranslationMessages(filePath: string): Promise<TranslationMessages> {
  const raw = await readFile(filePath, 'utf8');
  const parsed = parse(raw);

  if (!parsed || typeof parsed !== 'object') {
    throw new Error(`Translation file ${filePath} did not parse to an object.`);
  }

  const topLevel = Object.values(parsed as Record<string, unknown>)[0];

  if (!topLevel || typeof topLevel !== 'object') {
    throw new Error(`Translation file ${filePath} does not contain a locale object.`);
  }

  return topLevel as TranslationMessages;
}

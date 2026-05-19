import { getMessage } from './i18n';
import type { LocaleConfig, PageKey } from './types';

type PageRouteKey = Exclude<PageKey, 'not-found'>;

export function getLocaleLabel(locale: LocaleConfig, messages: Record<string, unknown>): string {
  return getMessage(messages, 'language', locale.path);
}

export function getPageTitle(pageKey: PageRouteKey, fallback: string, messages: Record<string, unknown>): string {
  switch (pageKey) {
    case 'home':
      return getMessage(messages, 'title.index', fallback);
    case 'graphics':
      return getMessage(messages, 'title.graphics', fallback);
    default:
      return fallback;
  }
}

export function getPageDescription(pageKey: PageRouteKey, fallback: string, messages: Record<string, unknown>): string {
  switch (pageKey) {
    case 'home':
      return getMessage(messages, 'meta.index.description', fallback);
    case 'graphics':
      return getMessage(messages, 'meta.graphics.description', fallback);
    default:
      return fallback;
  }
}


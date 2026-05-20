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
    case 'exchanges':
      return getMessage(messages, 'portal.exchanges.metaTitle', fallback);
    case 'wallet-providers':
      return getMessage(messages, 'portal.wallets.metaTitle', fallback);
    case 'builders':
      return getMessage(messages, 'portal.builders.metaTitle', fallback);
    case 'investors':
      return getMessage(messages, 'portal.investors.metaTitle', fallback);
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
    case 'exchanges':
      return getMessage(messages, 'portal.exchanges.metaDescription', fallback);
    case 'wallet-providers':
      return getMessage(messages, 'portal.wallets.metaDescription', fallback);
    case 'builders':
      return getMessage(messages, 'portal.builders.metaDescription', fallback);
    case 'investors':
      return getMessage(messages, 'portal.investors.metaDescription', fallback);
    default:
      return fallback;
  }
}

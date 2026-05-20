import type { LanguageLink, LocaleConfig, PageKey } from './types';
import { siteLocales } from './locales';
import { getPageSlug } from './routes';

type PageRouteKey = Exclude<PageKey, 'not-found'>;

const assetPrefixes = ['/img/', '/fonts/', '/css/', '/js/'];
const assetFiles = new Set(['/bitcoin.pdf', '/favicon.ico', '/robots.txt', '/404.html', '/50x.html', '/sitemap.xml']);

function joinPath(...segments: string[]): string {
  const cleaned = segments.map((segment) => segment.replace(/^\/+|\/+$/g, '')).filter(Boolean);

  return `/${cleaned.join('/')}${cleaned.length ? '/' : ''}`;
}

function joinFilePath(...segments: string[]): string {
  return segments.filter(Boolean).join('/');
}

function isAssetHref(href: string): boolean {
  return assetFiles.has(href) || assetPrefixes.some((prefix) => href.startsWith(prefix));
}

export function getPagePath(pageKey: PageRouteKey, locale: LocaleConfig, alias = false): string {
  const slug = getPageSlug(pageKey);

  if (alias && locale.path === 'en') {
    return joinPath('en', slug);
  }

  return locale.path === 'en' ? joinPath(slug) : joinPath(locale.path, slug);
}

export function getPageFilePath(pageKey: PageRouteKey, locale: LocaleConfig): string {
  const slug = getPageSlug(pageKey);
  const base = locale.path === 'en' ? slug : joinFilePath(locale.path, slug);

  return `${base ? `${base}/` : ''}index.html`;
}

export function localizeHref(href: string | undefined, locale: LocaleConfig): string | undefined {
  if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) {
    return href;
  }

  if (isAssetHref(href)) {
    return href;
  }

  if (href === '/') {
    return getPagePath('home', locale);
  }

  if (href === '/graphics/' || href === 'graphics/') {
    return getPagePath('graphics', locale);
  }

  if (href === '/exchanges/' || href === 'exchanges/') {
    return getPagePath('exchanges', locale);
  }

  if (href === '/wallet-providers/' || href === 'wallet-providers/') {
    return getPagePath('wallet-providers', locale);
  }

  if (href === '/builders/' || href === 'builders/') {
    return getPagePath('builders', locale);
  }

  if (href === '/investors/' || href === 'investors/') {
    return getPagePath('investors', locale);
  }

  return href;
}

export function buildLanguageLinksWithLabels(
  pageKey: PageRouteKey,
  activeLocale: LocaleConfig,
  labelForLocale: (locale: LocaleConfig) => string = (locale) => locale.path.toUpperCase(),
): LanguageLink[] {
  return siteLocales.map((locale) => ({
    label: labelForLocale(locale),
    href: getPagePath(pageKey, locale),
    hreflang: locale.hreflang,
    active: locale.path === activeLocale.path,
  }));
}

export function buildCanonicalHref(origin: string, pageKey: PageRouteKey, locale: LocaleConfig, alias = false): string {
  return new URL(getPagePath(pageKey, locale, alias), origin).toString();
}

export function buildPageOutputs(pageKey: PageRouteKey, locale: LocaleConfig): string[] {
  const outputs = [getPageFilePath(pageKey, locale)];

  if (locale.path === 'en') {
    const slug = getPageSlug(pageKey);
    outputs.push(`${locale.path}${slug ? `/${slug}` : ''}/index.html`);
  }

  return outputs;
}

export const routeHrefToPageKey = {
  '/': 'home',
  '/graphics/': 'graphics',
  '/exchanges/': 'exchanges',
  '/wallet-providers/': 'wallet-providers',
  '/builders/': 'builders',
  '/investors/': 'investors',
} as const satisfies Record<string, PageRouteKey>;

export function buildCanonicalLocale(locale: LocaleConfig): LocaleConfig {
  return locale;
}

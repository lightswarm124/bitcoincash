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

function localizeRoutePrefix(href: string, route: PageRouteKey, locale: LocaleConfig): string | undefined {
  const canonicalPrefix = `/${getPageSlug(route)}/`;
  const aliasPrefix = `${getPageSlug(route)}/`;

  if (href === canonicalPrefix || href === aliasPrefix) {
    return getPagePath(route, locale);
  }

  if (href.startsWith(canonicalPrefix)) {
    return `${getPagePath(route, locale)}${href.slice(canonicalPrefix.length)}`;
  }

  if (href.startsWith(aliasPrefix)) {
    return `${getPagePath(route, locale)}${href.slice(aliasPrefix.length)}`;
  }

  return undefined;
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

  const localizedLearn = localizeRoutePrefix(href, 'learn', locale);
  if (localizedLearn) {
    return localizedLearn;
  }

  const localizedEcosystem = localizeRoutePrefix(href, 'ecosystem', locale);
  if (localizedEcosystem) {
    return localizedEcosystem;
  }

  const localizedGraphics = localizeRoutePrefix(href, 'graphics', locale);
  if (localizedGraphics) {
    return localizedGraphics;
  }

  return href;
}

export function buildLanguageLinksWithLabels(
  pageKey: PageRouteKey,
  activeLocale: LocaleConfig,
  labelForLocale: (locale: LocaleConfig) => string = (locale) => (locale.path === 'en' ? 'English' : locale.path.toUpperCase()),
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
  '/learn/': 'learn',
  '/ecosystem/': 'ecosystem',
  '/graphics/': 'graphics',
} as const satisfies Record<string, PageRouteKey>;

export function buildCanonicalLocale(locale: LocaleConfig): LocaleConfig {
  return locale;
}

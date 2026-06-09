import { getMessage } from './i18n';
import type { LocaleConfig, PageKey } from './types';

type PageRouteKey = Exclude<PageKey, 'not-found'>;

export const siteName = 'Bitcoin Cash';
const organizationSameAs = [
  'https://www.reddit.com/r/Bitcoincash/',
  'https://github.com/zquestz/bitcoincash',
  'https://t.me/bitcoincash',
];

function normalizeOgLocale(hreflang: string): string {
  const [language = 'en', region] = hreflang.split('-');

  if (!region) {
    return `${language.toLowerCase()}_US`;
  }

  return `${language.toLowerCase()}_${region.toUpperCase()}`;
}

export function getLocaleLabel(locale: LocaleConfig, messages: Record<string, unknown>): string {
  return getMessage(messages, 'language', locale.path);
}

export function getPageTitle(pageKey: PageRouteKey, fallback: string, messages: Record<string, unknown>): string {
  switch (pageKey) {
    case 'home':
      return getMessage(messages, 'title.index', fallback);
    case 'learn':
      return getMessage(messages, 'title.learn', fallback);
    case 'ecosystem':
      return getMessage(messages, 'title.ecosystem', fallback);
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
    case 'learn':
      return getMessage(messages, 'meta.learn.description', fallback);
    case 'ecosystem':
      return getMessage(messages, 'meta.ecosystem.description', fallback);
    case 'graphics':
      return getMessage(messages, 'meta.graphics.description', fallback);
    default:
      return fallback;
  }
}

export function getOpenGraphLocale(locale: LocaleConfig): string {
  return normalizeOgLocale(locale.hreflang);
}

export function getOpenGraphImage(siteOrigin: string): string {
  return new URL('/img/bitcoincash-twitter.webp', siteOrigin).toString();
}

export function getOpenGraphImageAlt(): string {
  return `${siteName} logo and brand artwork`;
}

export function buildStructuredData(params: {
  locale: LocaleConfig;
  pageKey: PageRouteKey;
  title: string;
  description: string;
  canonical: string;
  siteOrigin: string;
}): Record<string, unknown>[] {
  const websiteId = `${params.siteOrigin}#website`;
  const organizationId = `${params.siteOrigin}#organization`;
  const pageImage = new URL('/img/bitcoincash-twitter.webp', params.siteOrigin).toString();
  const baseWebPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${params.canonical}#webpage`,
    url: params.canonical,
    name: params.title,
    headline: params.title,
    description: params.description,
    inLanguage: params.locale.hreflang,
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    image: pageImage,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: pageImage,
      contentUrl: pageImage,
      width: 1200,
      height: 630,
      caption: `${siteName} brand artwork`,
    },
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    url: params.siteOrigin,
    name: siteName,
    description: params.description,
    inLanguage: params.locale.hreflang,
    publisher: { '@id': organizationId },
    image: pageImage,
  };

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: siteName,
    url: params.siteOrigin,
    logo: new URL('/img/bitcoin-cash-logo-horizontal.svg', params.siteOrigin).toString(),
    image: pageImage,
    sameAs: organizationSameAs,
  };

  if (params.pageKey === 'home') {
    return [organization, website, baseWebPage];
  }

  return [
    organization,
    website,
    {
      ...baseWebPage,
      mainEntityOfPage: params.canonical,
    },
  ];
}

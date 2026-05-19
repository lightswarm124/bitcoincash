import type { LocaleConfig } from './types';

export const siteLocales: readonly LocaleConfig[] = [
  { path: 'en', hreflang: 'en', translationFile: 'translations/en.yml', dir: 'ltr' },
  { path: 'ar', hreflang: 'ar', translationFile: 'translations/ar.yml', dir: 'rtl' },
  { path: 'cs', hreflang: 'cs', translationFile: 'translations/cs.yml', dir: 'ltr' },
  { path: 'de', hreflang: 'de', translationFile: 'translations/de.yml', dir: 'ltr' },
  { path: 'de-ch', hreflang: 'de-CH', translationFile: 'translations/de-ch.yml', dir: 'ltr' },
  { path: 'el', hreflang: 'el', translationFile: 'translations/el.yml', dir: 'ltr' },
  { path: 'eo', hreflang: 'eo', translationFile: 'translations/eo.yml', dir: 'ltr' },
  { path: 'es', hreflang: 'es', translationFile: 'translations/es.yml', dir: 'ltr' },
  { path: 'fa', hreflang: 'fa', translationFile: 'translations/fa.yml', dir: 'rtl' },
  { path: 'fil', hreflang: 'fil', translationFile: 'translations/fil.yml', dir: 'ltr' },
  { path: 'fr', hreflang: 'fr', translationFile: 'translations/fr.yml', dir: 'ltr' },
  { path: 'hi', hreflang: 'hi', translationFile: 'translations/hi.yml', dir: 'ltr' },
  { path: 'hu', hreflang: 'hu', translationFile: 'translations/hu.yml', dir: 'ltr' },
  { path: 'id', hreflang: 'id', translationFile: 'translations/id.yml', dir: 'ltr' },
  { path: 'it', hreflang: 'it', translationFile: 'translations/it.yml', dir: 'ltr' },
  { path: 'ja', hreflang: 'ja', translationFile: 'translations/ja.yml', dir: 'ltr' },
  { path: 'ko', hreflang: 'ko', translationFile: 'translations/ko.yml', dir: 'ltr' },
  { path: 'ms', hreflang: 'ms', translationFile: 'translations/ms.yml', dir: 'ltr' },
  { path: 'nl', hreflang: 'nl', translationFile: 'translations/nl.yml', dir: 'ltr' },
  { path: 'pl', hreflang: 'pl', translationFile: 'translations/pl.yml', dir: 'ltr' },
  { path: 'pt', hreflang: 'pt-BR', translationFile: 'translations/pt-BR.yml', dir: 'ltr' },
  { path: 'ru', hreflang: 'ru', translationFile: 'translations/ru.yml', dir: 'ltr' },
  { path: 'sk', hreflang: 'sk', translationFile: 'translations/sk.yml', dir: 'ltr' },
  { path: 'th', hreflang: 'th', translationFile: 'translations/th.yml', dir: 'ltr' },
  { path: 'tl', hreflang: 'tl', translationFile: 'translations/tl.yml', dir: 'ltr' },
  { path: 'tr', hreflang: 'tr', translationFile: 'translations/tr.yml', dir: 'ltr' },
  { path: 'uk', hreflang: 'uk', translationFile: 'translations/uk.yml', dir: 'ltr' },
  { path: 'vi', hreflang: 'vi', translationFile: 'translations/vi.yml', dir: 'ltr' },
  { path: 'zh-cn', hreflang: 'zh-CN', translationFile: 'translations/zh-CN.yml', dir: 'ltr' },
  { path: 'zh-tw', hreflang: 'zh-TW', translationFile: 'translations/zh-TW.yml', dir: 'ltr' },
] as const;

export function getLocaleByPath(path: string): LocaleConfig | undefined {
  return siteLocales.find((locale) => locale.path === path);
}

export function getDefaultLocale(): LocaleConfig {
  return getLocaleByPath('en') ?? siteLocales[0]!;
}

export function htmlLang(locale: LocaleConfig): string {
  const primary = locale.hreflang.split('-')[0] ?? locale.hreflang;

  return primary.toLowerCase();
}

export function localePathForSlug(locale: LocaleConfig, slug: string): string {
  if (!slug) {
    return `/${locale.path}/`;
  }

  return `/${locale.path}/${slug}/`;
}

export function rootLocaleFileName(locale: LocaleConfig): string {
  return `index.${locale.path}.html`;
}

export function routeFilePath(locale: LocaleConfig, slug: string): string {
  if (!slug) {
    return `${locale.path}/index.html`;
  }

  return `${slug}/index.html`;
}

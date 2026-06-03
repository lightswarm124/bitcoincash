import type { LanguageLink, LocaleConfig, PageKey, RuntimeState } from './types';
import { buildLanguageLinksWithLabels } from './routing';
import { getLocaleLabel } from './seo';

type PageRouteKey = Exclude<PageKey, 'not-found'>;

export function buildRuntimeState<TData>(params: {
  locale: LocaleConfig;
  pageKey: PageRouteKey;
  title: string;
  description: string;
  canonical: string;
  data: TData;
  messages: Record<string, unknown>;
  languageLinks?: LanguageLink[];
}): RuntimeState<TData> {
  return {
    locale: params.locale,
    pageKey: params.pageKey,
    title: params.title,
    description: params.description,
    canonical: params.canonical,
    messages: params.messages,
    languageLinks:
      params.languageLinks ??
      buildLanguageLinksWithLabels(params.pageKey, params.locale, (candidate) => getLocaleLabel(candidate, params.messages)),
    data: params.data,
  };
}

export function buildDefaultRuntimeState<TData>(params: {
  locale: LocaleConfig;
  pageKey: PageRouteKey;
  title: string;
  description: string;
  canonical: string;
  data: TData;
  messages?: Record<string, unknown>;
}): RuntimeState<TData> {
  return buildRuntimeState({
    ...params,
    messages: params.messages ?? {},
    languageLinks: buildLanguageLinksWithLabels(params.pageKey, params.locale, (candidate) =>
      candidate.path === 'en' ? 'English' : candidate.path.toUpperCase(),
    ),
  });
}

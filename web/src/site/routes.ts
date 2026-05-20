import type { PageKey } from './types';

export const pageRouteConfig = {
  home: { slug: '', localized: true },
  graphics: { slug: 'graphics', localized: true },
  exchanges: { slug: 'exchanges', localized: true },
  'wallet-providers': { slug: 'wallet-providers', localized: true },
  builders: { slug: 'builders', localized: true },
  investors: { slug: 'investors', localized: true },
} as const satisfies Record<Exclude<PageKey, 'not-found'>, { slug: string; localized: boolean }>;

export type SiteRouteKey = Exclude<PageKey, 'not-found'>;

export function getPageSlug(pageKey: SiteRouteKey): string {
  return pageRouteConfig[pageKey].slug;
}

export function isLocalizedPage(pageKey: SiteRouteKey): boolean {
  return pageRouteConfig[pageKey].localized;
}

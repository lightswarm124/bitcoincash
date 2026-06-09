import type { PageKey } from './types';

export const pageRouteConfig = {
  home: { slug: '', localized: true },
  learn: { slug: 'learn', localized: true },
  ecosystem: { slug: 'ecosystem', localized: true },
  graphics: { slug: 'graphics', localized: true },
} as const satisfies Record<Exclude<PageKey, 'not-found'>, { slug: string; localized: boolean }>;

export type SiteRouteKey = Exclude<PageKey, 'not-found'>;

export function getPageSlug(pageKey: SiteRouteKey): string {
  return pageRouteConfig[pageKey].slug;
}

export function isLocalizedPage(pageKey: SiteRouteKey): boolean {
  return pageRouteConfig[pageKey].localized;
}

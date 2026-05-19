import { graphicsPage } from '@/pages/graphics';
import { homePage } from '@/pages/home';
import type { PageDefinition, PageKey } from './types';

export const sitePages = {
  home: homePage,
  graphics: graphicsPage,
} satisfies Record<Exclude<PageKey, 'not-found'>, PageDefinition<any>>;

export const sitePageOrder = ['home', 'graphics'] as const satisfies readonly Exclude<PageKey, 'not-found'>[];

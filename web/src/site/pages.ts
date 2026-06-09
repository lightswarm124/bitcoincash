import { graphicsPage } from '@/pages/graphics';
import { ecosystemPage } from '@/pages/ecosystem';
import { learnPage } from '@/pages/learn';
import { homePage } from '@/pages/home';
import type { PageDefinition, PageKey } from './types';

export const sitePages = {
  home: homePage,
  learn: learnPage,
  ecosystem: ecosystemPage,
  graphics: graphicsPage,
} satisfies Record<Exclude<PageKey, 'not-found'>, PageDefinition<any>>;

export const sitePageOrder = ['home', 'learn', 'ecosystem', 'graphics'] as const satisfies readonly Exclude<PageKey, 'not-found'>[];

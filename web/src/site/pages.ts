import { graphicsPage } from '@/pages/graphics';
import { buildersPage } from '@/pages/builders';
import { exchangesPage } from '@/pages/exchanges';
import { investorsPage } from '@/pages/investors';
import { homePage } from '@/pages/home';
import { walletProvidersPage } from '@/pages/wallet-providers';
import type { PageDefinition, PageKey } from './types';

export const sitePages = {
  home: homePage,
  graphics: graphicsPage,
  exchanges: exchangesPage,
  'wallet-providers': walletProvidersPage,
  builders: buildersPage,
  investors: investorsPage,
} satisfies Record<Exclude<PageKey, 'not-found'>, PageDefinition<any>>;

export const sitePageOrder = ['home', 'graphics', 'exchanges', 'wallet-providers', 'builders', 'investors'] as const satisfies readonly Exclude<PageKey, 'not-found'>[];

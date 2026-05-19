import { exchangeLogos, explorerLogos, graphicsColors, graphicsLogos, graphicsMerchantBadges, nodeLogos, projectLogos, serviceLogos, walletLogos } from './assets';
import type { GraphicsPageData, HomePageData } from './types';

export const homeFeatureIcons: HomePageData['featureIcons'] = ['bolt', 'thumbs-up', 'arrow-down', 'check', 'cubes', 'lock'];

export function buildHomeData(): HomePageData {
  return {
    featureIcons: homeFeatureIcons,
    wallets: walletLogos,
    nodes: nodeLogos,
    services: serviceLogos,
    explorers: explorerLogos,
    projects: projectLogos,
    exchanges: exchangeLogos,
  };
}

export function buildGraphicsData(): GraphicsPageData {
  return {
    logos: graphicsLogos,
    merchantBadges: graphicsMerchantBadges,
    colors: graphicsColors,
  };
}

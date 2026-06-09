import { exchangeLogos, explorerLogos, graphicsColors, graphicsLogos, graphicsMerchantBadges, nodeLogos, projectLogos, serviceLogos, walletLogos } from './assets';
import { ecosystemSections } from './ecosystem';
import { learnPageData } from './learn';
import type { EcosystemPageData, GraphicsPageData, HomePageData, LearnPageData } from './types';

export const homeFeatureIcons: HomePageData['featureIcons'] = ['bolt', 'thumbs-up', 'arrow-down', 'check', 'cubes', 'lock'];

export function buildHomeData(): HomePageData {
  return {
    featureIcons: homeFeatureIcons,
    ecosystem: ecosystemSections,
    learn: learnPageData,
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

export function buildEcosystemData(): EcosystemPageData {
  return {
    ecosystem: ecosystemSections,
  };
}

export function buildLearnData(): LearnPageData {
  return learnPageData;
}

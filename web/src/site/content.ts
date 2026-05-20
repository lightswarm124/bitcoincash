import { exchangeLogos, explorerLogos, graphicsColors, graphicsLogos, graphicsMerchantBadges, nodeLogos, projectLogos, serviceLogos, walletLogos } from './assets';
import type { BuilderResource, CapabilityItem, GraphicsPageData, HomePageData, PortalComparisonRow, TimelineItem } from './types';

export const homeFeatureIcons: HomePageData['featureIcons'] = ['bolt', 'thumbs-up', 'arrow-down', 'check', 'cubes', 'lock'];

export const portalAudienceCards = [
  {
    eyebrow: 'For exchanges',
    title: 'Exchanges',
    description: 'Support BCH confidently, understand CashAddr and CashTokens, and prepare for growing token and application activity.',
    href: '/exchanges/',
  },
  {
    eyebrow: 'For wallets',
    title: 'Wallet Providers',
    description: 'Add modern BCH support: CashTokens, BCMR metadata, NFTs, and application connection flows.',
    href: '/wallet-providers/',
  },
  {
    eyebrow: 'For builders',
    title: 'Builders',
    description: 'Use CashTokens, covenants, CashScript, Libauth, Chaingraph, and chipnet to build low-fee financial applications.',
    href: '/builders/',
  },
  {
    eyebrow: 'For investors',
    title: 'Curious Investors',
    description: 'Understand how BCH evolved from peer-to-peer cash into a broader programmable money network.',
    href: '/investors/',
  },
] satisfies HomePageData['audienceCards'];

export const portalCapabilities = [
  { title: 'Low-fee payments', description: 'Fast transfers with low on-chain fees.', status: 'supported' },
  { title: 'CashAddr', description: 'Modern address format for BCH sending and receiving.', status: 'supported' },
  { title: 'CashTokens', description: 'Native fungible tokens and NFTs on BCH.', status: 'supported' },
  { title: 'BCMR metadata', description: 'Identity and token metadata registry support.', status: 'supported' },
  { title: 'Covenants / smart contracts', description: 'Programmable transaction logic with BCH consensus features.', status: 'supported' },
  { title: 'CLTV / CSV', description: 'Time-locking primitives for contracts and payment flows.', status: 'supported' },
  { title: 'Introspection', description: 'Script inspection of transaction state.', status: 'supported' },
  { title: 'BigInt', description: 'High-precision arithmetic for contract logic.', status: 'supported' },
  { title: 'Pay to Script', description: 'Spend to script templates for richer contract workflows.', status: 'supported' },
  { title: 'Bounded loops', description: 'Controlled iteration in script execution.', status: 'supported' },
  { title: 'Functions', description: 'Reusable logic definitions in BCH script.', status: 'supported' },
  { title: 'Bitwise operations', description: 'Low-level script operations for advanced contracts.', status: 'supported' },
] satisfies CapabilityItem[];

export const portalTimeline = [
  {
    year: '2023',
    title: 'CashTokens + P2SH32',
    description: 'Native tokens, including fungible tokens and NFTs, were introduced alongside P2SH32.',
  },
  {
    year: '2024',
    title: 'ABLA',
    description: 'Adaptive block size limit work continued to keep BCH scalable and responsive to demand.',
  },
  {
    year: '2025',
    title: 'VM Limits + BigInt',
    description: 'Virtual machine limits and high-precision arithmetic expanded what contract authors can express.',
  },
  {
    year: '2026',
    title: 'P2S, bounded loops, functions, bitwise operations',
    description: 'The 2026 upgrade set adds Pay to Script and more expressive contract primitives for builders.',
  },
] satisfies TimelineItem[];

export const builderResources = [
  { title: 'CashScript', href: 'https://cashscript.org/', description: 'Smart contract language and tooling for BCH.', category: 'Tooling', status: 'active', openSource: true, lastVerified: '2026-05-20' },
  { title: 'Libauth', href: 'https://libauth.org/', description: 'Bitcoin Cash authorization and scripting utilities.', category: 'Tooling', status: 'active', openSource: true, lastVerified: '2026-05-20' },
  { title: 'mainnet-js', href: 'https://mainnet.cash/', description: 'JavaScript SDK for BCH applications and wallets.', category: 'Tooling', status: 'active', openSource: true, lastVerified: '2026-05-20' },
  { title: 'Bitauth IDE', href: 'https://ide.bitauth.com/', description: 'Interactive environment for BCH script and contract development.', category: 'Tooling', status: 'active', openSource: true, lastVerified: '2026-05-20' },
  { title: 'Chaingraph', href: 'https://chaingraph.cash/', description: 'Indexing and chain data tooling for BCH applications.', category: 'Infrastructure', status: 'active', openSource: true, lastVerified: '2026-05-20' },
  { title: 'Fulcrum', href: 'https://fulcrumserver.org/', description: 'Electrum server for BCH wallets and infrastructure.', category: 'Infrastructure', status: 'active', openSource: true, lastVerified: '2026-05-20' },
  { title: 'Chipnet', href: 'https://bitcoincashnode.org/en/download.html', description: 'Test network for BCH upgrade and application testing.', category: 'Testing', status: 'active', notes: 'Use current upgrade specs and node release notes when linking chipnet resources.', lastVerified: '2026-05-20' },
  { title: 'BCMR', href: 'https://cashtokens.org/docs/bcmr/chip/', description: 'Metadata standard for CashTokens identities and tags.', category: 'Tokens', status: 'active', openSource: true, lastVerified: '2026-05-20' },
] satisfies BuilderResource[];

export const walletCapabilityMatrix: PortalComparisonRow[] = [
  { label: 'Send / receive BCH', values: ['yes', 'yes', 'yes', 'yes'] },
  { label: 'CashAddr', values: ['yes', 'yes', 'yes', 'yes'] },
  { label: 'CashTokens receive', values: ['partial', 'partial', 'yes', 'yes'] },
  { label: 'CashTokens send', values: ['partial', 'no', 'yes', 'yes'] },
  { label: 'BCMR metadata', values: ['partial', 'partial', 'yes', 'yes'] },
  { label: 'NFT commitments', values: ['partial', 'no', 'yes', 'yes'] },
  { label: 'dApp connection', values: ['no', 'no', 'partial', 'yes'] },
  { label: 'Hardware wallet support', values: ['yes', 'yes', 'partial', 'partial'] },
  { label: 'Watch-only / xpub', values: ['yes', 'yes', 'yes', 'yes'] },
  { label: 'Privacy features', values: ['yes', 'partial', 'partial', 'partial'] },
  { label: 'Contract interaction', values: ['partial', 'no', 'partial', 'yes'] },
] satisfies PortalComparisonRow[];

export const exchangeChecklist = [
  'Verify CashAddr deposit and withdrawal support.',
  'Document confirmation policy and reorg handling.',
  'Implement BCH fee estimation and UTXO selection carefully.',
  'Flag CashTokens deposits explicitly and warn on unsupported assets.',
  'Review BCMR and token metadata handling before listing tokenized BCH assets.',
] as const;

export const exchangeResources = [
  { title: 'CashAddr overview', href: 'https://cashaddress.org/', description: 'Address format reference for BCH operations.', category: 'Addresses', status: 'active', lastVerified: '2026-05-20' },
  { title: 'CashTokens intro', href: 'https://cashtokens.org/docs/intro', description: 'Native BCH token system overview.', category: 'Tokens', status: 'active', lastVerified: '2026-05-20' },
  { title: 'CashTokens CHIP', href: 'https://cashtokens.org/docs/spec/chip', description: 'Consensus-level token specification.', category: 'Tokens', status: 'active', lastVerified: '2026-05-20' },
  { title: '2026 upgrade spec', href: 'https://upgradespecs.bitcoincashnode.org/2026-05-15-upgrade/', description: 'Planned 2026 BCH upgrade details.', category: 'Upgrades', status: 'active', lastVerified: '2026-05-20' },
  { title: 'Bitcoin Cash Node v29', href: 'https://bitcoincashnode.org/en/newsroom/announcing-bitcoin-cash-node-v29-0-0', description: 'Node release notes and upgrade context.', category: 'Infrastructure', status: 'active', lastVerified: '2026-05-20' },
] satisfies BuilderResource[];

export const applicationGroups = [
  { title: 'Payments', items: [walletLogos[0]!, walletLogos[1]!, walletLogos[2]!, walletLogos[3]!] },
  { title: 'Wallets', items: walletLogos.slice(0, 8) },
  { title: 'Tokens', items: [projectLogos[1]!, projectLogos[6]!, projectLogos[8]!, projectLogos[19]!]},
  { title: 'DeFi', items: [projectLogos[5]!, projectLogos[6]!, projectLogos[17]!, projectLogos[18]!]},
  { title: 'Stablecoins', items: [serviceLogos[0]!, serviceLogos[2]!, serviceLogos[3]!, serviceLogos[14]!] },
  { title: 'Infrastructure', items: [nodeLogos[0]!, nodeLogos[1]!, nodeLogos[2]!, serviceLogos[26]!] },
  { title: 'Developer tooling', items: [projectLogos[4]!, projectLogos[7]!, projectLogos[6]!, projectLogos[17]!] },
  { title: 'Privacy', items: [projectLogos[0]!, serviceLogos[33]!, serviceLogos[34]!, serviceLogos[17]!] },
] satisfies HomePageData['applicationGroups'];

export function buildExchangesPageData() {
  return {
    checklist: exchangeChecklist,
    resources: exchangeResources,
  };
}

export function buildWalletProvidersPageData() {
  return {
    matrix: walletCapabilityMatrix,
  };
}

export function buildBuildersPageData() {
  return {
    resources: builderResources,
    capabilities: portalCapabilities,
  };
}

export function buildInvestorsPageData() {
  return {
    timeline: portalTimeline,
  };
}

export function buildHomeData(): HomePageData {
  return {
    featureIcons: homeFeatureIcons,
    wallets: walletLogos,
    nodes: nodeLogos,
    services: serviceLogos,
    explorers: explorerLogos,
    projects: projectLogos,
    exchanges: exchangeLogos,
    audienceCards: portalAudienceCards,
    capabilities: portalCapabilities,
    timeline: portalTimeline,
    builderResources,
    applicationGroups,
  };
}

export function buildGraphicsData(): GraphicsPageData {
  return {
    logos: graphicsLogos,
    merchantBadges: graphicsMerchantBadges,
    colors: graphicsColors,
  };
}

import {
  exchangeLogos,
  explorerLogos,
  nodeLogos,
  projectLogos,
  serviceLogos,
  walletLogos,
} from './assets';
import type {
  EcosystemCategory,
  EcosystemItem,
  EcosystemSection,
  EcosystemStatus,
  LogoLink,
} from './types';

type ItemOverrides = Record<string, Partial<EcosystemItem>>;
type ManualItemDraft = {
  name: string;
  description?: string;
  href?: string;
  image?: string;
  tags?: string[];
  bchNative?: boolean;
  cashTokensSupport?: boolean | 'partial' | 'unknown';
  openSource?: boolean | 'unknown';
  aliases?: string[];
  referenceUrls?: string[];
  notes?: string;
  lastVerified?: string;
};

const walletMap = new Map(walletLogos.map((item) => [item.title, item]));
const nodeMap = new Map(nodeLogos.map((item) => [item.title, item]));
const serviceMap = new Map(serviceLogos.map((item) => [item.title, item]));
const explorerMap = new Map(explorerLogos.map((item) => [item.title, item]));
const projectMap = new Map(projectLogos.map((item) => [item.title, item]));
const exchangeMap = new Map(exchangeLogos.map((item) => [item.title, item]));

const categorySummaries: Record<EcosystemCategory, string> = {
  wallets: 'self-custody wallet with BCH support',
  'hardware-wallets': 'hardware wallet or cold-storage option used with BCH',
  'exchanges-swaps': 'exchange or swap service that lists BCH',
  'payments-merchants': 'payment processor or merchant tool that supports BCH',
  'cashtokens-defi-dapps': 'BCH-native protocol, dApp, or token-focused application',
  'developer-tools': 'developer library, tool, or reference for building on BCH',
  'nodes-infrastructure': 'node implementation or infrastructure project for BCH',
  'explorers-analytics': 'block explorer or analytics resource for BCH',
  'community-media-education': 'community, media, or education resource in the BCH ecosystem',
  'commerce-gift-cards-spending': 'commerce, gift-card, or spending service that can accept BCH',
  'gaming-entertainment': 'game or entertainment service that has supported BCH',
  'legacy-archive': 'historical BCH ecosystem project preserved for reference',
  'unverified-needs-review': 'listing that needs manual verification before it can be treated as current',
};

const statusLabels: Record<EcosystemStatus, string> = {
  featured: 'Featured',
  active: 'Active',
  'external-support': 'External support',
  legacy: 'Legacy',
  renamed: 'Renamed',
  unverified: 'Unverified',
  'needs-review': 'Needs review',
};

function defaultDescription(
  name: string,
  category: EcosystemCategory,
  status: EcosystemStatus,
): string {
  const core = categorySummaries[category];

  if (status === 'featured') {
    return `${name} is a featured ${core}.`;
  }

  if (status === 'active') {
    return `${name} is an active ${core}.`;
  }

  if (status === 'external-support') {
    return `${name} is an external ${core}.`;
  }

  if (status === 'renamed') {
    return `${name} is the current public name for a renamed ${core}.`;
  }

  if (status === 'legacy') {
    return `${name} is a legacy ${core}.`;
  }

  return `${name} needs manual verification before it can be treated as current.`;
}

function pickLink(source: Map<string, LogoLink>, title: string): LogoLink {
  const link = source.get(title);

  if (!link) {
    throw new Error(`Missing ecosystem link for ${title}`);
  }

  return link;
}

function createItem(
  link: LogoLink | undefined,
  category: EcosystemCategory,
  status: EcosystemStatus,
  overrides: Partial<EcosystemItem> = {},
): EcosystemItem {
  const name = overrides.name ?? link?.title ?? '';
  const item: EcosystemItem = {
    name,
    category,
    status,
    description:
      overrides.description ?? defaultDescription(name, category, status),
  };

  const href = overrides.href ?? link?.href;
  const image = overrides.image ?? link?.image;

  if (href) {
    item.href = href;
  }

  if (image) {
    item.image = image;
  }

  if (overrides.tags) {
    item.tags = overrides.tags;
  }

  if (overrides.bchNative !== undefined) {
    item.bchNative = overrides.bchNative;
  }

  if (overrides.cashTokensSupport !== undefined) {
    item.cashTokensSupport = overrides.cashTokensSupport;
  }

  if (overrides.openSource !== undefined) {
    item.openSource = overrides.openSource;
  }

  if (overrides.aliases) {
    item.aliases = overrides.aliases;
  }

  if (overrides.referenceUrls) {
    item.referenceUrls = overrides.referenceUrls;
  }

  if (overrides.notes) {
    item.notes = overrides.notes;
  }

  if (overrides.lastVerified) {
    item.lastVerified = overrides.lastVerified;
  }

  return item;
}

function makeItems(
  source: Map<string, LogoLink>,
  category: EcosystemCategory,
  status: EcosystemStatus,
  titles: string[],
  overrides: ItemOverrides = {},
): EcosystemItem[] {
  return titles.map((title) =>
    createItem(
      pickLink(source, title),
      category,
      status,
      overrides[title] ?? {},
    ),
  );
}

function makeManualItem(
  category: EcosystemCategory,
  status: EcosystemStatus,
  item: ManualItemDraft,
): EcosystemItem {
  const draft: EcosystemItem = {
    name: item.name,
    category,
    status,
    description:
      item.description ?? defaultDescription(item.name, category, status),
  };

  if (item.href) {
    draft.href = item.href;
  }

  if (item.image) {
    draft.image = item.image;
  }

  if (item.tags) {
    draft.tags = item.tags;
  }

  if (item.bchNative !== undefined) {
    draft.bchNative = item.bchNative;
  }

  if (item.cashTokensSupport !== undefined) {
    draft.cashTokensSupport = item.cashTokensSupport;
  }

  if (item.openSource !== undefined) {
    draft.openSource = item.openSource;
  }

  if (item.aliases) {
    draft.aliases = item.aliases;
  }

  if (item.referenceUrls) {
    draft.referenceUrls = item.referenceUrls;
  }

  if (item.notes) {
    draft.notes = item.notes;
  }

  if (item.lastVerified) {
    draft.lastVerified = item.lastVerified;
  }

  return draft;
}

function section(
  id: EcosystemCategory,
  title: string,
  description: string,
  items: EcosystemItem[],
): EcosystemSection {
  return { id, title, description, items };
}

function statusRank(status: EcosystemStatus): number {
  switch (status) {
    case 'featured':
      return 0;
    case 'active':
      return 1;
    case 'external-support':
      return 2;
    case 'renamed':
      return 3;
    case 'legacy':
      return 4;
    case 'needs-review':
      return 5;
    case 'unverified':
      return 6;
    default:
      return 99;
  }
}

export function sortEcosystemItems(items: EcosystemItem[]): EcosystemItem[] {
  return [...items].sort((left, right) => {
    const statusDiff = statusRank(left.status) - statusRank(right.status);

    if (statusDiff !== 0) {
      return statusDiff;
    }

    return left.name.localeCompare(right.name, undefined, {
      sensitivity: 'base',
    });
  });
}

export function filterEcosystemSections(params: {
  sections: EcosystemSection[];
  query?: string;
  status?: EcosystemStatus | 'all';
}): EcosystemSection[] {
  const query = params.query?.trim().toLowerCase() ?? '';
  const status = params.status ?? 'all';

  return params.sections
    .map((sectionItem) => {
      const items = sortEcosystemItems(sectionItem.items).filter((item) => {
        const matchesStatus = status === 'all' || item.status === status;
        const haystack = [
          item.name,
          item.description,
          item.category,
          item.status,
          ...(item.tags ?? []),
          ...(item.aliases ?? []),
          item.notes ?? '',
        ]
          .join(' ')
          .toLowerCase();
        const matchesQuery = query.length === 0 || haystack.includes(query);

        return matchesStatus && matchesQuery;
      });

      return items.length > 0 ? { ...sectionItem, items } : null;
    })
    .filter((sectionItem): sectionItem is EcosystemSection => sectionItem !== null);
}

export function buildEcosystemPreviewSections(
  sections: EcosystemSection[],
): EcosystemSection[] {
  const previewCategories: EcosystemCategory[] = [
    'wallets',
    'payments-merchants',
    'cashtokens-defi-dapps',
    'developer-tools',
    'nodes-infrastructure',
    'explorers-analytics',
    'community-media-education',
  ];

  return sections
    .filter((sectionItem) => previewCategories.includes(sectionItem.id))
    .map((sectionItem) => ({
      ...sectionItem,
      items: sortEcosystemItems(sectionItem.items).slice(0, 4),
    }));
}

const walletOverrides: ItemOverrides = {
  'Electron Cash': {
    tags: ['Desktop', 'Mobile', 'CashTokens', 'CashFusion', 'Open source'],
    bchNative: true,
    cashTokensSupport: true,
    openSource: true,
  },
  Cashonize: {
    tags: ['Web', 'Android', 'CashTokens', 'WalletConnect'],
    bchNative: true,
    cashTokensSupport: true,
  },
  Paytaca: {
    tags: ['Mobile', 'Browser extension', 'CashTokens', 'Merchant tools'],
    bchNative: true,
    cashTokensSupport: true,
  },
  Zapit: {
    tags: ['Mobile', 'Browser extension', 'P2P exchange'],
    bchNative: true,
    cashTokensSupport: true,
  },
  Selene: {
    tags: ['iOS', 'Android', 'Web', 'Self-custody'],
    bchNative: true,
  },
  'Flowee Pay': {
    tags: ['Mobile', 'Desktop', 'SPV', 'Payments'],
    bchNative: true,
  },
};

const hardwareOverrides: ItemOverrides = {
  Ledger: { tags: ['Hardware', 'Cold storage'], openSource: false },
  Trezor: { tags: ['Hardware', 'Cold storage'], openSource: true },
  KeepKey: { tags: ['Hardware', 'Cold storage'] },
  Satochip: { tags: ['Hardware', 'Smart card', 'Cold storage'] },
};

const paymentOverrides: ItemOverrides = {
  Bitpay: { name: 'BitPay', aliases: ['Bitpay'], status: 'external-support' },
  OxaPay: { name: 'OxaPay', aliases: ['OxaPay'], status: 'external-support' },
};

const exchangeOverrides: ItemOverrides = {
  Coinex: { name: 'CoinEx', aliases: ['Coinex'], status: 'renamed' },
  Cexio: { name: 'CEX.IO', aliases: ['Cexio'], status: 'renamed' },
  Crypto: { name: 'Crypto.com', aliases: ['Crypto'], status: 'renamed' },
  Bit: { name: 'Bit.com', aliases: ['Bit'], status: 'renamed' },
  FLASHIFT: { name: 'Flashift', aliases: ['FLASHIFT'], status: 'renamed' },
};

const ecosystemSections: EcosystemSection[] = [
  section(
    'wallets',
    'Wallets',
    'Self-custody and multi-asset wallets that support BCH, including BCH-native apps and broader wallet suites.',
    [
      ...makeItems(walletMap, 'wallets', 'featured', ['Electron Cash', 'Cashonize', 'Paytaca'], walletOverrides),
      ...makeItems(walletMap, 'wallets', 'active', ['Zapit', 'Selene', 'Flowee Pay'], walletOverrides),
      ...makeItems(
        walletMap,
        'wallets',
        'external-support',
        ['Bitcoin.com', 'Edge', 'Stack Wallet', 'Cake Wallet', 'Bitpay Wallet', 'OxaPay Wallet', 'XDEFI Wallet', 'Exodus', 'CoinEx Wallet', 'Coin Space', 'Guarda Wallet', 'Coinomi', 'Gem Wallet', 'Unstoppable Wallet'],
        walletOverrides,
      ),
    ],
  ),
  section(
    'hardware-wallets',
    'Hardware Wallets',
    'Cold-storage devices and hardware wallets commonly used with BCH.',
    makeItems(
      walletMap,
      'hardware-wallets',
      'external-support',
      ['Ledger', 'Trezor', 'KeepKey', 'Satochip'],
      hardwareOverrides,
    ),
  ),
  section(
    'exchanges-swaps',
    'Exchanges & Swaps',
    'Centralized exchanges, swap services, and brokerages that list BCH or support BCH conversions.',
    [
      ...makeItems(
        exchangeMap,
        'exchanges-swaps',
        'external-support',
        ['THORSwap', 'OKX', 'Coinbase', 'Binance', 'Kraken', 'eToro', 'Buda', 'Gemini', 'Uphold', 'Sideshift AI', 'ShapeShift', 'Korbit', 'BtcBox', 'Changelly', 'HitBTC', 'Bithumb', 'Paribu', 'BitcoinVN', 'Coinone', 'SimpleFX', 'bitFlyer', 'Poloniex', 'Bitcoin.de', 'Independent Reserve', 'ChangeNOW', 'Bitstamp', 'CoinFalcon', 'Exmo', 'Coincheck', 'Matrixport', 'StealthEx', 'Bitvavo', 'Swapzone', 'WhalesHeaven', 'SimpleSwap', 'CypherGoat'],
        exchangeOverrides,
      ),
      createItem(
        pickLink(exchangeMap, 'Coinbase Pro'),
        'exchanges-swaps',
        'legacy',
        {
          name: 'Coinbase Pro',
          tags: ['Legacy', 'Archived exchange'],
          aliases: ['Coinbase Pro'],
          referenceUrls: ['https://pro.coinbase.com/'],
          notes: 'Legacy product preserved for historical reference.',
        },
      ),
      createItem(
        pickLink(exchangeMap, 'Coinex'),
        'exchanges-swaps',
        'renamed',
        {
          name: 'CoinEx',
          aliases: ['Coinex'],
          referenceUrls: ['https://www.coinex.com/'],
        },
      ),
      createItem(
        pickLink(exchangeMap, 'Cexio'),
        'exchanges-swaps',
        'renamed',
        {
          name: 'CEX.IO',
          aliases: ['Cexio'],
          referenceUrls: ['https://cex.io/'],
        },
      ),
      createItem(
        pickLink(exchangeMap, 'Crypto'),
        'exchanges-swaps',
        'renamed',
        {
          name: 'Crypto.com',
          aliases: ['Crypto'],
          referenceUrls: ['https://crypto.com/'],
        },
      ),
      createItem(
        pickLink(exchangeMap, 'Bit'),
        'exchanges-swaps',
        'renamed',
        {
          name: 'Bit.com',
          aliases: ['Bit'],
          referenceUrls: ['https://bit.com/'],
        },
      ),
      createItem(
        pickLink(exchangeMap, 'FLASHIFT'),
        'exchanges-swaps',
        'renamed',
        {
          name: 'Flashift',
          aliases: ['FLASHIFT'],
          referenceUrls: ['https://flashift.app/'],
        },
      ),
    ],
  ),
  section(
    'payments-merchants',
    'Payment Processors & Merchant Tools',
    'Gateways, processors, and merchant tools that accept BCH or make BCH payments easier to integrate.',
    [
      ...makeItems(
        serviceMap,
        'payments-merchants',
        'active',
        ['BCH Bull', 'Apirone', 'GoCrypto', 'Bitcoin.com Maps', 'Bitgree', 'CoinPayments', 'CoinGate', 'GoUrl', 'ALFAcoins', 'ViaBTC', 'NOWPayments', 'Coinremitter', 'Alchemy Pay'],
      ),
      makeManualItem('payments-merchants', 'active', {
        name: 'Paytaca POS',
        description: 'Merchant point-of-sale tools from Paytaca.',
        href: 'https://www.paytaca.com/applications/pos',
        notes: 'Current merchant tooling highlighted in the 2026 brief.',
      }),
      makeManualItem('payments-merchants', 'active', {
        name: 'Bitcoin Cash Register',
        description: 'Android merchant register app for BCH payments.',
        href: 'https://play.google.com/store/apps/details?id=com.bitcoin.merchant.app',
        notes: 'Current merchant tooling highlighted in the 2026 brief.',
      }),
      ...makeItems(
        serviceMap,
        'payments-merchants',
        'external-support',
        ['Bitpay', 'OxaPay', 'Living Room Of Satoshi', 'Web Money', 'Bitcoin India', 'Menufy', 'Coinbase Card', 'Coinbase Commerce', 'Nexo', 'eGifter', 'Prompt.Cash', 'Coin Rabbit', 'AEON'],
        paymentOverrides,
      ),
    ],
  ),
  section(
    'cashtokens-defi-dapps',
    'CashTokens, DeFi & dApps',
    'BCH-native protocols, token tools, privacy tooling, and decentralized applications.',
    [
      ...makeItems(projectMap, 'cashtokens-defi-dapps', 'featured', ['CashFusion', 'CashTokens', 'Flipstarter', 'AnyHedge']),
      ...makeItems(projectMap, 'cashtokens-defi-dapps', 'active', ['SLP Dev', 'minisatoshi', 'Fountainhead', 'One Surgery', 'Spedn', 'TapSwap', 'Tokenaut']),
      makeManualItem('cashtokens-defi-dapps', 'active', {
        name: 'Cauldron',
        description: 'CashTokens DEX and DeFi tooling for BCH.',
        href: 'https://cauldron.quest/',
        referenceUrls: ['https://docs.riftenlabs.com/cauldron/', 'https://defillama.com/protocol/cauldron'],
      }),
      makeManualItem('cashtokens-defi-dapps', 'active', {
        name: 'Moria / MUSD',
        description: 'Stable-value BCH ecosystem project.',
        href: 'https://moria.money/',
        referenceUrls: ['https://app.moria.money/terms'],
      }),
      makeManualItem('cashtokens-defi-dapps', 'active', {
        name: 'StableHedge',
        description: 'A BCH stablehedge research and implementation reference.',
        href: 'https://github.com/paytaca/stablehedge-paper',
        notes: 'Research reference preserved from the 2026 brief.',
      }),
      makeManualItem('cashtokens-defi-dapps', 'active', {
        name: 'CashTokens Studio',
        description: 'Paytaca CashTokens studio for creating and managing assets.',
        href: 'https://www.paytaca.com/applications/cashtokens-studio',
      }),
      makeManualItem('cashtokens-defi-dapps', 'active', {
        name: 'DropShip',
        description: 'BCH commerce and shipping project.',
        href: 'https://dropship.cash/',
      }),
      makeManualItem('cashtokens-defi-dapps', 'active', {
        name: 'BCH PUMP',
        description: 'Experimental BCH project from the 2026 brief.',
        href: 'https://bchpump.cash/',
      }),
      makeManualItem('cashtokens-defi-dapps', 'active', {
        name: 'FundMe.cash',
        description: 'BCH-native fundraising and crowdfunding project.',
        href: 'https://fundme.cash/',
      }),
      ...makeItems(projectMap, 'cashtokens-defi-dapps', 'external-support', ['BCH.Guru', 'Cash-Ninjas', 'Reapers']),
    ],
  ),
  section(
    'developer-tools',
    'Developer Tools & Libraries',
    'Protocol tooling, references, and libraries for building BCH software.',
    [
      ...makeItems(projectMap, 'developer-tools', 'active', ['Fulcrum', 'Bitcoin Cash Research', 'Awesome Bitcoin Cash']),
      makeManualItem('developer-tools', 'active', {
        name: 'Cash Address',
        image: '/img/wallets/cashaddress.webp',
        description:
          'Cash Address is a utility for working with BCH cashaddr formats and address conversion.',
        tags: ['Address tool', 'Utilities'],
        bchNative: true,
        openSource: true,
        notes: 'Moved out of the wallet bucket because it is an address utility, not a wallet.',
      }),
      createItem(pickLink(projectMap, 'CashScript'), 'developer-tools', 'active', {
        name: 'CashScript',
        tags: ['Smart contracts', 'Open source'],
        bchNative: true,
        cashTokensSupport: true,
        openSource: true,
      }),
      createItem(pickLink(projectMap, 'Chaingraph'), 'developer-tools', 'active', {
        tags: ['Indexer', 'Protocol data'],
        openSource: true,
      }),
      createItem(pickLink(projectMap, 'Libauth'), 'developer-tools', 'active', {
        tags: ['Library', 'Open source'],
        openSource: true,
      }),
      createItem(pickLink(projectMap, 'Bitauth IDE'), 'developer-tools', 'active', {
        tags: ['IDE', 'Developer tooling'],
      }),
      makeManualItem('developer-tools', 'active', {
        name: 'Mainnet.cash',
        description: 'JavaScript/TypeScript BCH app SDK.',
        href: 'https://mainnet.cash/',
      }),
      makeManualItem('developer-tools', 'active', {
        name: 'documentation.cash',
        description: 'Documentation hub for BCH app development.',
        href: 'https://documentation.cash/',
      }),
      makeManualItem('developer-tools', 'active', {
        name: 'Developers.Cash',
        description: 'Developer resources and guidance for BCH builders.',
        href: 'https://developers.cash/',
      }),
      makeManualItem('developer-tools', 'active', {
        name: 'Bitcoin Cash Standards',
        description: 'Standards and interoperability references for BCH software.',
        href: 'https://bitcoincashstandards.org/',
      }),
      makeManualItem('developer-tools', 'active', {
        name: 'Quantumroot',
        description: 'Advanced research preview for quantum-secure vault ideas.',
        href: 'https://github.com/bitjson/quantumroot/',
      }),
    ],
  ),
  section(
    'nodes-infrastructure',
    'Nodes & Network Infrastructure',
    'Full node implementations and infrastructure that help validate and support the BCH network.',
    [
      ...makeItems(nodeMap, 'nodes-infrastructure', 'active', ['Bitcoin Cash Node', 'BCHD', 'Knuth']),
      makeManualItem('nodes-infrastructure', 'active', {
        name: 'Bitcoin Unlimited',
        description: 'Alternative BCH node implementation.',
        href: 'https://www.bitcoinunlimited.info/',
      }),
      makeManualItem('nodes-infrastructure', 'active', {
        name: 'Bitcoin Verde',
        description: 'Bitcoin Verde node and infrastructure project.',
        href: 'https://bitcoinverde.org/',
      }),
      makeManualItem('nodes-infrastructure', 'active', {
        name: 'Rostrum',
        description: 'Indexing and server tooling for BCH infrastructure.',
        href: 'https://github.com/SoftwareVerde/rostrum',
      }),
      makeManualItem('nodes-infrastructure', 'active', {
        name: 'Flowee',
        description: 'BCH infrastructure and software project.',
        href: 'https://flowee.org/',
      }),
    ],
  ),
  section(
    'explorers-analytics',
    'Explorers & Analytics',
    'Block explorers, transaction viewers, and analytics tools for the BCH network.',
    [
      ...makeItems(explorerMap, 'explorers-analytics', 'active', ['Blockchair', 'TxStreet', 'BCH Explorer']),
      ...makeItems(serviceMap, 'explorers-analytics', 'active', ['SLP Explorer', 'Coin Dance', 'Fork.lol']),
      makeManualItem('explorers-analytics', 'active', {
        name: '3XPL BCH',
        description: 'BCH explorer and analytics service.',
        href: 'https://3xpl.com/bitcoin-cash',
      }),
      makeManualItem('explorers-analytics', 'active', {
        name: 'Paytaca BCH Explorer',
        description: 'Paytaca explorer and analytics tooling for BCH.',
        href: 'https://bchexplorer.info/',
        referenceUrls: ['https://github.com/paytaca/bitcoincash-explorer'],
      }),
    ],
  ),
  section(
    'community-media-education',
    'Community, Media & Education',
    'Writing platforms, community hubs, educational resources, and BCH advocacy projects.',
    [
      ...makeItems(serviceMap, 'community-media-education', 'active', ['read.cash', 'noise.app', 'memo.cash']),
      ...makeItems(projectMap, 'community-media-education', 'active', ['EatBCH', 'GiveCrypto']),
      makeManualItem('community-media-education', 'active', {
        name: 'Bitcoin Cash Podcast',
        description: 'Podcast covering BCH ecosystem news and commentary.',
        href: 'https://www.bitcoincashpodcast.com/',
      }),
      makeManualItem('community-media-education', 'active', {
        name: 'BCH FAQ',
        description: 'Frequently asked questions and educational resource.',
        href: 'https://bchfaq.com/',
      }),
      makeManualItem('community-media-education', 'active', {
        name: 'BCH.info',
        description: 'General BCH information and educational resource.',
        href: 'https://bch.info/',
      }),
      makeManualItem('community-media-education', 'active', {
        name: 'BCH Bliss',
        description: 'Community and educational BCH resource.',
        href: 'https://www.bchbliss.com/',
      }),
      makeManualItem('community-media-education', 'active', {
        name: 'minisatoshi.cash',
        description: 'Community ecosystem and BCH education resource.',
        href: 'https://minisatoshi.cash/',
      }),
      ...makeItems(projectMap, 'community-media-education', 'external-support', ['Bitcoin Cash Research', 'Awesome Bitcoin Cash']),
      makeManualItem('community-media-education', 'legacy', {
        name: 'Learn Bitcoin Cash',
        description: 'Historical educational project preserved from the legacy BCH site.',
        image: '/img/projects/learnbitcoincash.webp',
        notes: 'Legacy archive item from the old ecosystem listing.',
      }),
      makeManualItem('community-media-education', 'legacy', {
        name: 'The Bitcoin Cash Fund',
        description: 'Historical community fund project preserved for reference.',
        image: '/img/projects/thebitcoincashfund.webp',
        notes: 'Legacy archive item from the old ecosystem listing.',
      }),
    ],
  ),
  section(
    'commerce-gift-cards-spending',
    'Commerce, Gift Cards & Spending',
    'Ways to spend BCH in the real world, from gift cards to travel, utilities, and everyday commerce.',
    [
      ...makeItems(serviceMap, 'commerce-gift-cards-spending', 'active', ['CheapAir', 'Namecheap', 'Living Room Of Satoshi', 'Bitcoin India', 'Menufy', 'eGifter', 'Prompt.Cash']),
      ...makeItems(serviceMap, 'commerce-gift-cards-spending', 'external-support', ['Coin Rabbit', 'Web Money', 'Coinbase Card', 'Coinbase Commerce', 'Nexo', 'AEON']),
      ...makeItems(serviceMap, 'commerce-gift-cards-spending', 'legacy', ['Bitgree']),
    ],
  ),
  section(
    'gaming-entertainment',
    'Gaming & Entertainment',
    'Games, poker, and entertainment projects that have accepted BCH or been part of the ecosystem.',
    [
      ...makeItems(serviceMap, 'gaming-entertainment', 'active', ['BCH.games', 'Blockchain Poker', 'BASEPOKER', 'Satoshi Dice', 'Rocketr']),
      ...makeItems(projectMap, 'gaming-entertainment', 'legacy', ['Cash-Ninjas', 'Reapers']),
      makeManualItem('gaming-entertainment', 'legacy', {
        name: 'Goblins',
        image: '/img/projects/goblins.webp',
        description: 'Historical entertainment project preserved from the legacy BCH site.',
        notes: 'Legacy archive item from the old ecosystem listing.',
      }),
      makeManualItem('gaming-entertainment', 'legacy', {
        name: 'NFT Rarity',
        image: '/img/projects/nftrarity.webp',
        description: 'Historical NFT-focused project preserved from the legacy BCH site.',
        notes: 'Legacy archive item from the old ecosystem listing.',
      }),
    ],
  ),
  section(
    'legacy-archive',
    'Legacy / Archive',
    'Historical BCH ecosystem entries kept in the directory so older projects remain discoverable.',
    [
      makeManualItem('legacy-archive', 'legacy', {
        name: 'CashShuffle',
        image: '/img/projects/cashshuffle.webp',
        notes: 'Legacy privacy project preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'PayButton',
        image: '/img/projects/paybutton.webp',
        notes: 'Legacy project preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'CoinText',
        image: '/img/services/cointext.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'SmartBCH',
        image: '/img/projects/smartbch.webp',
        notes: 'Legacy project preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'BlockDozer',
        image: '/img/services/blockdozer.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Chaintip',
        image: '/img/services/chaintip.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Tippr',
        image: '/img/services/tippr.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Coinify',
        image: '/img/services/coinify.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'BlockCard',
        image: '/img/services/blockcard.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Unbanked',
        image: '/img/services/unbanked.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Zabo',
        image: '/img/services/zabo.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'SmartScan',
        image: '/img/services/smartscan.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'ExploreCash',
        image: '/img/services/explorecash.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'GitCash',
        image: '/img/services/gitcash.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'MemberCash',
        image: '/img/services/membercash.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Detoken',
        image: '/img/services/detoken.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Hop.cash',
        image: '/img/services/hopcash.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Piixpay',
        image: '/img/services/piixpay.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Purse.io',
        image: '/img/services/purseio.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Smartsafe',
        image: '/img/services/smartsafe.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Sonar',
        image: '/img/services/sonar.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'The Sphere',
        image: '/img/services/thesphere.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Tip Bitcoin Cash',
        image: '/img/services/tipbitcoincash.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Venezuela Workers',
        image: '/img/services/venezuelaworkers.webp',
        notes: 'Legacy service preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'OpenBazaar',
        image: '/img/projects/openbazaar.webp',
        notes: 'Legacy marketplace project preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'FundMe',
        image: '/img/projects/fundme.webp',
        notes: 'Legacy project preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'HelpMe',
        image: '/img/projects/helpme.webp',
        notes: 'Legacy project preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'Accept Bitcoin Cash',
        image: '/img/projects/acceptbitcoincash.webp',
        notes: 'Legacy promotional project preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'XCPCash',
        image: '/img/projects/xcpcash.webp',
        notes: 'Legacy project preserved for reference.',
      }),
      makeManualItem('legacy-archive', 'legacy', {
        name: 'LNS',
        image: '/img/projects/lns.webp',
        notes: 'Legacy project preserved for reference.',
      }),
    ],
  ),
  section(
    'unverified-needs-review',
    'Unverified / Needs Review',
    'Items that still need manual verification before they should be treated as active or supported.',
    [
      makeManualItem('unverified-needs-review', 'unverified', {
        name: 'BestRate',
        image: '/img/exchanges/bestrate.webp',
        notes: 'Needs current verification.',
      }),
      makeManualItem('unverified-needs-review', 'unverified', {
        name: 'Karsha Exchange',
        image: '/img/exchanges/karsha.webp',
        notes: 'Needs current verification.',
      }),
      makeManualItem('unverified-needs-review', 'unverified', {
        name: 'WhalesHeaven',
        image: '/img/exchanges/whalesheaven.webp',
        notes: 'Needs current verification.',
      }),
      makeManualItem('unverified-needs-review', 'unverified', {
        name: 'CypherGoat',
        image: '/img/exchanges/cyphergoat.webp',
        notes: 'Needs current verification.',
      }),
      makeManualItem('unverified-needs-review', 'unverified', {
        name: 'AEON',
        image: '/img/services/aeon.webp',
        notes: 'Needs current verification.',
      }),
      makeManualItem('unverified-needs-review', 'unverified', {
        name: 'BCH.Guru',
        image: '/img/projects/guru.webp',
        notes: 'Needs current verification.',
      }),
      makeManualItem('unverified-needs-review', 'unverified', {
        name: 'Fountainhead',
        image: '/img/projects/fountainhead.webp',
        notes: 'Needs current verification.',
      }),
      makeManualItem('unverified-needs-review', 'unverified', {
        name: 'One Surgery',
        image: '/img/projects/onesurgery.webp',
        notes: 'Needs current verification.',
      }),
      makeManualItem('unverified-needs-review', 'unverified', {
        name: 'OPTN Wallet',
        notes: 'Wallet mentioned in the brief; needs manual verification.',
      }),
    ],
  ),
];

export { statusLabels, ecosystemSections };

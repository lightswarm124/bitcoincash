export interface LearnReference {
  label: string;
  href: string;
}

export interface LearnCard {
  title: string;
  copy: string;
  cta: string;
  href: string;
  tags: string[];
  references?: LearnReference[];
}

export interface LearnQuickReference {
  term: string;
  copy: string;
  href: string;
  cta: string;
}

export interface LearnConcept {
  id: string;
  title: string;
  copy: string;
  references?: LearnReference[];
}

export interface LearnTimelineItem {
  year: string;
  title: string;
  copy: string;
  references: LearnReference[];
}

export interface LearnPath {
  title: string;
  copy: string;
  links: LearnReference[];
}

export interface LearnResource {
  title: string;
  copy: string;
  href: string;
}

export interface LearnFaqItem {
  question: string;
  answer: string;
}

export interface LearnPageData {
  previewCards: LearnCard[];
  quickReference: LearnQuickReference[];
  concepts: LearnConcept[];
  upgrades: LearnTimelineItem[];
  paths: LearnPath[];
  resources: LearnResource[];
  faq: LearnFaqItem[];
  sources: LearnReference[];
}

export const learnPreviewCards: LearnCard[] = [
  {
    title: "What is Bitcoin Cash?",
    copy:
      "Bitcoin Cash is decentralized peer-to-peer electronic cash: money you can send globally, hold yourself, and use without needing an account with a bank, app, or payment network.",
    cta: "Read the basics",
    href: "/learn/#what-is-bch",
    tags: ["Basics", "Self-custody", "Payments"],
  },
  {
    title: "Why low fees matter",
    copy:
      "BCH scales on-chain so everyday payments, remittances, merchant transactions, tips, and app interactions can stay inexpensive even as usage grows.",
    cta: "Learn about payments",
    href: "/learn/#low-fees",
    tags: ["Payments", "Merchants", "Global use"],
  },
  {
    title: "Native tokens on BCH",
    copy:
      "CashTokens let people and applications create native BCH assets, including fungible tokens, NFTs, identity commitments, and contract-readable messages.",
    cta: "Learn CashTokens",
    href: "/learn/#cashtokens",
    tags: ["Tokens", "NFTs", "Apps"],
    references: [
      { label: "CashTokens", href: "https://cashtokens.org/" },
      { label: "Intro docs", href: "https://cashtokens.org/docs/intro/" },
      {
        label: "2023 upgrade",
        href: "https://upgradespecs.bitcoincashnode.org/2023-05-15-upgrade/",
      },
    ],
  },
  {
    title: "Smart contracts without account-based complexity",
    copy:
      "Bitcoin Cash contracts run on a UTXO model. With CashVM, CashScript, introspection, CashTokens, BigInt, loops, functions, and Pay-to-Script, developers can build vaults, DEXs, stablecoin systems, escrows, prediction markets, and other on-chain applications.",
    cta: "Explore BCH contracts",
    href: "/learn/#contracts",
    tags: ["CashVM", "CashScript", "Covenants", "Builders"],
    references: [
      {
        label: "CashScript basics",
        href: "https://cashscript.org/docs/basics/about",
      },
      {
        label: "CashScript showcase",
        href: "https://cashscript.org/docs/showcase",
      },
      {
        label: "BCHN v28.0.0",
        href: "https://docs.bitcoincashnode.org/doc/release-notes/release-notes-28.0.0/",
      },
      {
        label: "BCHN v29.0.0",
        href: "https://docs.bitcoincashnode.org/doc/release-notes/release-notes-29.0.0/",
      },
    ],
  },
  {
    title: "Adaptive blockspace",
    copy:
      "ABLA, the Adaptive Blocksize Limit Algorithm, lets BCH capacity respond to sustained demand rather than relying on a permanently fixed blocksize limit.",
    cta: "Learn ABLA",
    href: "/learn/#scaling",
    tags: ["Scaling", "ABLA", "Low fees"],
    references: [
      {
        label: "2024 upgrade",
        href: "https://upgradespecs.bitcoincashnode.org/2024-05-15-upgrade/",
      },
      {
        label: "BCHN v27.0.0",
        href: "https://docs.bitcoincashnode.org/doc/release-notes/release-notes-27.0.0/",
      },
      {
        label: "ABLA overview",
        href: "https://blog.bitjson.com/bitcoin-cash-upgrade-2024/",
      },
    ],
  },
  {
    title: "Open protocol development",
    copy:
      "Bitcoin Cash upgrades are discussed publicly through Cash Improvement Proposals, research forums, implementation review, node software, and ecosystem coordination.",
    cta: "Follow BCH research",
    href: "/learn/#development",
    tags: ["CHIPs", "Research", "Open development"],
    references: [
      { label: "CHIPs", href: "https://bch.info/en/chips" },
      { label: "BCH research", href: "https://bitcoincashresearch.org/" },
      {
        label: "Upgrade docs",
        href: "https://docs.bitcoincashnode.org/doc/bch-upgrades/",
      },
    ],
  },
];

const learnQuickReference: LearnQuickReference[] = [
  {
    term: "UTXO",
    copy:
      "Bitcoin Cash balances are spendable outputs, not account entries. You spend specific outputs and receive new ones in return.",
    href: "#what-is-bch",
    cta: "Read the BCH model",
  },
  {
    term: "Self-custody",
    copy:
      "Your wallet holds the keys you control. Backups matter, because self-custody means you are responsible for recovery.",
    href: "#self-custody",
    cta: "Read about wallets",
  },
  {
    term: "CashTokens",
    copy:
      "Native BCH assets for fungible tokens, NFTs, identity commitments, and application state.",
    href: "#cashtokens",
    cta: "Read CashTokens",
  },
  {
    term: "CashVM",
    copy:
      "Contract features that let BCH scripts inspect transaction details and enforce spending rules.",
    href: "#contracts",
    cta: "Read about contracts",
  },
  {
    term: "ABLA",
    copy:
      "The adaptive blocksize limit algorithm that lets BCH capacity respond to sustained demand.",
    href: "#scaling",
    cta: "Read about scaling",
  },
  {
    term: "CHIPs",
    copy:
      "Cash Improvement Proposals are the public documents used to discuss and coordinate protocol upgrades.",
    href: "#development",
    cta: "Read about development",
  },
];

const learnConcepts: LearnConcept[] = [
  {
    id: "what-is-bch",
    title: "Peer-to-peer electronic cash",
    copy:
      "BCH is designed for direct payments. Instead of routing every payment through a bank or card network, users can send BCH directly from one wallet to another.",
  },
  {
    id: "self-custody",
    title: "Self-custody",
    copy:
      "With a self-custody wallet, your keys control your coins. This gives users more control, but also means users must protect their backups and avoid phishing.",
  },
  {
    id: "fixed-supply",
    title: "Fixed supply",
    copy:
      "Bitcoin Cash follows Bitcoin’s 21 million coin supply schedule. No central issuer can create unlimited BCH.",
  },
  {
    id: "low-fees",
    title: "Low fees",
    copy:
      "BCH prioritizes on-chain capacity so transactions can remain inexpensive for everyday payments and application use.",
  },
  {
    id: "cashtokens",
    title: "CashTokens",
    copy:
      "CashTokens are native assets on Bitcoin Cash. They can represent fungible tokens, NFTs, identity commitments, and application state used by smart contracts.",
    references: [{ label: "CashTokens intro", href: "https://cashtokens.org/docs/intro/" }],
  },
  {
    id: "contracts",
    title: "CashVM and covenants",
    copy:
      "CashVM is the Bitcoin Cash virtual machine. BCH contracts can inspect transaction details and enforce spending rules, enabling vaults, escrows, DEX trades, stablecoin systems, crowdfunding, and more.",
    references: [
      { label: "CashScript basics", href: "https://cashscript.org/docs/basics/about" },
      { label: "CashScript showcase", href: "https://cashscript.org/docs/showcase" },
    ],
  },
  {
    id: "scaling",
    title: "ABLA",
    copy:
      "ABLA is Bitcoin Cash’s adaptive blocksize limit. It allows block capacity to adjust with sustained demand, supporting BCH’s goal of keeping payments inexpensive as usage grows.",
    references: [
      {
        label: "2024 upgrade",
        href: "https://upgradespecs.bitcoincashnode.org/2024-05-15-upgrade/",
      },
    ],
  },
  {
    id: "development",
    title: "CHIPs",
    copy:
      "Cash Improvement Proposals, or CHIPs, are documents used to propose, discuss, and coordinate Bitcoin Cash protocol upgrades.",
    references: [
      { label: "BCH.info CHIPs", href: "https://bch.info/en/chips" },
      { label: "BCH research", href: "https://bitcoincashresearch.org/" },
    ],
  },
];

const learnUpgrades: LearnTimelineItem[] = [
  {
    year: "2023",
    title: "Native tokens and stronger contract addresses",
    copy:
      "The May 2023 upgrade activated CashTokens and P2SH32. CashTokens added native fungible and non-fungible token primitives to BCH, while P2SH32 improved support for stronger script hash addresses.",
    references: [
      {
        label: "2023 upgrade",
        href: "https://upgradespecs.bitcoincashnode.org/2023-05-15-upgrade/",
      },
      { label: "CashTokens intro", href: "https://cashtokens.org/docs/intro/" },
    ],
  },
  {
    year: "2024",
    title: "Adaptive blocksize scaling",
    copy:
      "The May 2024 upgrade activated the Adaptive Blocksize Limit Algorithm, allowing BCH block capacity to adjust with demand.",
    references: [
      {
        label: "2024 upgrade",
        href: "https://upgradespecs.bitcoincashnode.org/2024-05-15-upgrade/",
      },
      {
        label: "BCHN v27.0.0",
        href: "https://docs.bitcoincashnode.org/doc/release-notes/release-notes-27.0.0/",
      },
    ],
  },
  {
    year: "2025",
    title: "More practical smart contracts",
    copy:
      "The May 2025 upgrade added targeted virtual machine limits and high-precision arithmetic. These changes make advanced contracts more practical and reduce the need for inefficient workarounds.",
    references: [
      {
        label: "BCHN v28.0.0",
        href: "https://docs.bitcoincashnode.org/doc/release-notes/release-notes-28.0.0/",
      },
      {
        label: "BCHN announcement",
        href: "https://bitcoincashnode.org/en/newsroom/announcing-bitcoin-cash-node-v28-0-0",
      },
      { label: "2025 CHIPs", href: "https://blog.bitjson.com/2025-chips/" },
    ],
  },
  {
    year: "2026",
    title: "CashVM becomes more expressive",
    copy:
      "The May 2026 upgrade added Pay-to-Script, bounded loops, function definition/invocation, and bitwise operations. These features help developers write more compact, reusable, and efficient BCH contracts.",
    references: [
      {
        label: "BCHN v29.0.0",
        href: "https://docs.bitcoincashnode.org/doc/release-notes/release-notes-29.0.0/",
      },
      {
        label: "BCHN announcement",
        href: "https://bitcoincashnode.org/en/newsroom/announcing-bitcoin-cash-node-v29-0-0",
      },
      {
        label: "2026 upgrade",
        href: "https://upgradespecs.bitcoincashnode.org/2026-05-15-upgrade/",
      },
      {
        label: "Layla thread",
        href: "https://bitcoincashresearch.org/t/2026-layla-upgrade-lock-in-chip-endorsements-thread/1672",
      },
    ],
  },
];

const learnPaths: LearnPath[] = [
  {
    title: "New to BCH?",
    copy:
      "Start with a self-custody wallet, learn how backups work, receive a small amount of BCH, and try sending a low-fee transaction.",
    links: [
      { label: "Wallets in /ecosystem/", href: "/ecosystem/#ecosystem-wallets" },
      { label: "FAQ", href: "/learn/#faq" },
      { label: "BCH.info wallet resources", href: "https://bch.info/en/wallets" },
    ],
  },
  {
    title: "Accept BCH payments",
    copy:
      "BCH can be accepted directly with a wallet, through point-of-sale tools, or through payment processors. Merchants should compare custody, settlement, accounting, and regional support before choosing a setup.",
    links: [
      {
        label: "Payment tools in /ecosystem/",
        href: "/ecosystem/#ecosystem-payments-merchants",
      },
      { label: "Paytaca POS", href: "https://www.paytaca.com/applications/pos" },
      { label: "BitPay", href: "https://bitpay.com/" },
      { label: "OxaPay", href: "https://oxapay.com/" },
      { label: "CoinGate", href: "https://coingate.com/" },
      { label: "NOWPayments", href: "https://nowpayments.io/" },
    ],
  },
  {
    title: "Build apps on BCH",
    copy:
      "Developers can start with CashTokens documentation, CashScript, Libauth, Bitauth IDE, Mainnet.cash, Fulcrum, Chaingraph, and public research resources.",
    links: [
      {
        label: "Developer tools in /ecosystem/",
        href: "/ecosystem/#ecosystem-developer-tools",
      },
      { label: "CashTokens intro", href: "https://cashtokens.org/docs/intro/" },
      { label: "CashScript", href: "https://cashscript.org/" },
      { label: "Libauth", href: "https://github.com/bitauth/libauth" },
      { label: "Bitauth IDE", href: "https://ide.bitauth.com/" },
      { label: "Mainnet.cash", href: "https://mainnet.cash/" },
      { label: "Fulcrum", href: "https://github.com/cculianu/Fulcrum" },
      { label: "Chaingraph", href: "https://chaingraph.cash/" },
      { label: "Bitcoin Cash Research", href: "https://bitcoincashresearch.org/" },
    ],
  },
  {
    title: "Follow protocol development",
    copy:
      "BCH development is discussed in public through CHIPs, Bitcoin Cash Research, node implementations, technical documentation, and community review.",
    links: [
      { label: "BCH research", href: "https://bitcoincashresearch.org/" },
      { label: "BCH.info CHIPs", href: "https://bch.info/en/chips" },
      { label: "BCHN upgrade docs", href: "https://docs.bitcoincashnode.org/doc/bch-upgrades/" },
      { label: "Upgrade specs", href: "https://upgradespecs.bitcoincashnode.org/" },
    ],
  },
];

const learnResources: LearnResource[] = [
  {
    title: "Wallets",
    copy: "Self-custody wallets and payment apps.",
    href: "/ecosystem/#ecosystem-wallets",
  },
  {
    title: "Merchants",
    copy: "Ways to accept BCH online and in person.",
    href: "/ecosystem/#ecosystem-payments-merchants",
  },
  {
    title: "Builders",
    copy: "Libraries, tooling, and infrastructure for BCH apps.",
    href: "/ecosystem/#ecosystem-developer-tools",
  },
  {
    title: "Protocol history",
    copy: "Upgrade context and references from 2023 to 2026.",
    href: "/learn/#upgrades",
  },
  {
    title: "Research",
    copy: "Public discussion threads and implementation docs.",
    href: "https://bitcoincashresearch.org/",
  },
  {
    title: "CashTokens",
    copy: "Documentation for BCH-native assets and token behavior.",
    href: "https://cashtokens.org/",
  },
];

const learnFaq: LearnFaqItem[] = [
  {
    question: "What is Bitcoin Cash?",
    answer:
      "Bitcoin Cash is decentralized peer-to-peer electronic cash designed for fast, low-fee payments and open financial applications.",
  },
  {
    question: "How is Bitcoin Cash different from Bitcoin?",
    answer:
      "Bitcoin Cash focuses on low-cost on-chain payments and scalable blockspace, while preserving the same UTXO lineage and 21 million supply model.",
  },
  {
    question: "What are CashTokens?",
    answer:
      "CashTokens add native fungible and non-fungible asset support to Bitcoin Cash, enabling tokens and dApps at the protocol level.",
  },
  {
    question: "Can developers build smart contracts on BCH?",
    answer:
      "Yes. BCH supports covenant-style contract development with tools such as CashScript, Libauth, Bitauth IDE, Fulcrum, and Chaingraph.",
  },
  {
    question: "Why do low fees matter?",
    answer:
      "Low fees make BCH practical for everyday payments, remittances, merchant acceptance, and on-chain application use.",
  },
  {
    question: "How are BCH upgrades decided?",
    answer:
      "Protocol changes are proposed publicly, reviewed in the open, and implemented through node software, research discussion, and community coordination.",
  },
];

const learnSources: LearnReference[] = [
  { label: "CashTokens", href: "https://cashtokens.org/" },
  { label: "CashTokens intro", href: "https://cashtokens.org/docs/intro/" },
  { label: "BCHN upgrade specs", href: "https://upgradespecs.bitcoincashnode.org/" },
  { label: "BCH research", href: "https://bitcoincashresearch.org/" },
  { label: "BCH.info CHIPs", href: "https://bch.info/en/chips" },
];

export const learnPageData: LearnPageData = {
  previewCards: learnPreviewCards,
  quickReference: learnQuickReference,
  concepts: learnConcepts,
  upgrades: learnUpgrades,
  paths: learnPaths,
  resources: learnResources,
  faq: learnFaq,
  sources: learnSources,
};

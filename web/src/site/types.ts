import type { ReactNode } from 'react';

export type PageKey = 'home' | 'graphics' | 'exchanges' | 'wallet-providers' | 'builders' | 'investors' | 'not-found';

export interface LocaleConfig {
  path: string;
  hreflang: string;
  translationFile: string;
  dir: 'ltr' | 'rtl';
}

export interface LanguageLink {
  label: string;
  href: string;
  hreflang: string;
  active: boolean;
}

export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
  external?: boolean;
}

export interface MenuGroup {
  label: string;
  items: NavLink[];
}

export interface LogoLink {
  title: string;
  href: string;
  image: string;
  alt?: string;
  category?: string;
  status?: 'active' | 'legacy' | 'experimental';
  supportsBch?: boolean;
  supportsCashTokens?: boolean;
  supportsBcmr?: boolean;
  supportsNfts?: boolean;
  supportsDappConnect?: boolean;
  openSource?: boolean;
  lastVerified?: string;
  notes?: string;
}

export interface AssetDownload {
  label: string;
  href: string;
}

export interface GraphicsAssetTile {
  title: string;
  image: string;
  alt: string;
  downloads: AssetDownload[];
}

export interface FeatureItem {
  icon: 'bolt' | 'thumbs-up' | 'arrow-down' | 'check' | 'cubes' | 'lock';
  title: string;
  description: string;
}

export interface AudienceCard {
  title: string;
  description: string;
  href: string;
  eyebrow: string;
}

export interface CapabilityItem {
  title: string;
  description: string;
  status?: 'supported' | 'partial' | 'emerging' | 'legacy';
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface BuilderResource {
  title: string;
  description: string;
  href: string;
  category: string;
  status?: 'active' | 'legacy' | 'experimental';
  supportsBch?: boolean;
  supportsCashtokens?: boolean;
  supportsBcmr?: boolean;
  supportsNfts?: boolean;
  supportsDappConnect?: boolean;
  openSource?: boolean;
  lastVerified?: string;
  notes?: string;
}

export interface PortalComparisonRow {
  label: string;
  values: string[];
}

export interface QuestionAnswer {
  question: string;
  answers: string[];
}

export interface HomePageData {
  featureIcons: FeatureItem['icon'][];
  wallets: LogoLink[];
  nodes: LogoLink[];
  services: LogoLink[];
  explorers: LogoLink[];
  projects: LogoLink[];
  exchanges: LogoLink[];
  audienceCards: AudienceCard[];
  capabilities: CapabilityItem[];
  timeline: TimelineItem[];
  builderResources: BuilderResource[];
  applicationGroups: { title: string; items: LogoLink[] }[];
}

export interface GraphicsColor {
  hex: string;
  rgb: string;
  cmyk: string;
  pantone: string;
  swatch: string;
}

export interface GraphicsPageData {
  logos: GraphicsAssetTile[];
  merchantBadges: GraphicsAssetTile[];
  colors: GraphicsColor[];
}

export interface PortalPageData {
  resources: BuilderResource[];
  matrix: PortalComparisonRow[];
}

export interface PageProps<TData = unknown> {
  locale: LocaleConfig;
  pageKey: Exclude<PageKey, 'not-found'>;
  data: TData;
  messages: Record<string, unknown>;
  languageLinks?: LanguageLink[];
}

export interface PageContext {
  locale: LocaleConfig;
  messages: Record<string, unknown>;
}

export interface RuntimeState<TData = unknown> {
  locale: LocaleConfig;
  pageKey: Exclude<PageKey, 'not-found'>;
  title: string;
  description: string;
  canonical: string;
  messages: Record<string, unknown>;
  languageLinks?: LanguageLink[];
  data: TData;
}

export interface PageDefinition<TData = unknown> {
  key: Exclude<PageKey, 'not-found'>;
  slug: string;
  localized: boolean;
  title: (context: PageContext) => string;
  description: (context: PageContext) => string;
  render: (props: PageProps<TData>) => ReactNode;
  getData: (context: PageContext) => TData;
}

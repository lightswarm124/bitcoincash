import type { ReactNode } from 'react';

export type PageKey = 'home' | 'graphics' | 'not-found';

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

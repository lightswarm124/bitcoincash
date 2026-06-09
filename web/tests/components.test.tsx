import { render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { EcosystemDirectory } from '@/components/EcosystemDirectory';
import { GraphicsTileGrid } from '@/components/GraphicsTileGrid';
import { LogoGrid } from '@/components/LogoGrid';
import { SiteShell } from '@/components/SiteShell';
import { getDefaultLocale } from '@/site/locales';
import { buildLanguageLinksWithLabels } from '@/site/routing';
import { buildGraphicsData, buildHomeData, buildLearnData } from '@/site/content';
import { graphicsPage } from '@/pages/graphics';
import { homePage } from '@/pages/home';
import { learnPage } from '@/pages/learn';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('SiteShell', () => {
  it('renders the back-to-top anchor around page content', () => {
    render(
      <SiteShell pageKey="home">
        <main>Child content</main>
      </SiteShell>,
    );

    expect(screen.getByText('Child content')).toBeInTheDocument();
    expect(screen.getByLabelText('Back to top')).toHaveAttribute('href', '#start');
  });
});

describe('LogoGrid', () => {
  it('renders linked logo tiles', () => {
    render(
      <LogoGrid
        items={[
          {
            title: 'Example Wallet',
            href: 'https://example.com',
            image: '/img/example.svg',
            alt: 'Example wallet logo',
          },
        ]}
        columns={4}
      />,
    );

    const link = screen.getByRole('link', { name: /example wallet/i });
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(screen.getByAltText('Example wallet logo')).toHaveAttribute('src', '/img/example.svg');
  });
});

describe('GraphicsTileGrid', () => {
  it('renders graphic tiles and downloads', () => {
    render(
      <GraphicsTileGrid
        items={[
          {
            title: 'Logo Pack',
            image: '/img/logo-pack.png',
            alt: 'Bitcoin Cash logo pack',
            downloads: [{ label: 'PNG', href: '/img/logo-pack.png' }],
          },
        ]}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Logo Pack' })).toBeInTheDocument();
    expect(screen.getByAltText('Bitcoin Cash logo pack')).toHaveAttribute('src', '/img/logo-pack.png');
    expect(screen.getByRole('link', { name: 'PNG' })).toHaveAttribute('href', '/img/logo-pack.png');
  });
});

describe('EcosystemDirectory', () => {
  it('renders categorized cards with status labels', () => {
    const { container } = render(
      <EcosystemDirectory
        sections={[
          {
            id: 'wallets',
            title: 'Wallets',
            description: 'Wallets with BCH support.',
            items: [
              {
                name: 'Example Wallet',
                category: 'wallets',
                description: 'Example wallet description.',
                status: 'featured',
                href: 'https://example.com',
                tags: ['Desktop'],
              },
            ],
          },
        ]}
      />,
    );

    expect(within(container).getByRole('heading', { name: 'Wallets' })).toBeInTheDocument();
    expect(within(container).getByRole('link', { name: 'Open Example Wallet' })).toHaveAttribute('href', 'https://example.com');
    expect(screen.getByText('Featured')).toBeInTheDocument();
    expect(container.querySelector('a a')).toBeNull();
  });
});

describe('page anchors', () => {
  it('keeps the home navigation aligned with the in-page sections', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
      }),
    );

    const locale = getDefaultLocale();
    const HomePageView = homePage.render;
    const { container } = render(
      <HomePageView
        locale={locale}
        pageKey="home"
        data={buildHomeData()}
        messages={{}}
        languageLinks={buildLanguageLinksWithLabels('home', locale)}
      />,
    );

    expect(screen.getByRole('link', { name: 'Use BCH' })).toHaveAttribute('href', '#use-bch');
    expect(screen.getByRole('link', { name: 'Build' })).toHaveAttribute('href', '#build');
    expect(screen.getByRole('link', { name: 'Learn' })).toHaveAttribute('href', '/learn/');
    expect(container.querySelector('#use-bch')).toBeInTheDocument();
    expect(container.querySelector('#build')).toBeInTheDocument();
    expect(container.querySelector('#learn')).toBeInTheDocument();
  });

  it('keeps the graphics navigation aligned with the section ids', () => {
    const locale = getDefaultLocale();
    const GraphicsPageView = graphicsPage.render;
    const { container } = render(
      <GraphicsPageView
        locale={locale}
        pageKey="graphics"
        data={buildGraphicsData()}
        messages={{}}
        languageLinks={buildLanguageLinksWithLabels('graphics', locale)}
      />,
    );

    expect(screen.getByRole('link', { name: 'Logos' })).toHaveAttribute('href', '#logos');
    expect(screen.getByRole('link', { name: 'Merchant' })).toHaveAttribute('href', '#merchant');
    expect(screen.getByRole('link', { name: 'Identity' })).toHaveAttribute('href', '#identity');
    expect(container.querySelector('#logos')).toBeInTheDocument();
    expect(container.querySelector('#merchant')).toBeInTheDocument();
    expect(container.querySelector('#identity')).toBeInTheDocument();
  });

  it('renders the quick-reference block on the learn page', () => {
    const locale = getDefaultLocale();
    const LearnPageView = learnPage.render;

    render(
      <LearnPageView
        locale={locale}
        pageKey="learn"
        data={buildLearnData()}
        messages={{}}
        languageLinks={buildLanguageLinksWithLabels('learn', locale)}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Terms at a glance' })).toBeInTheDocument();
    const quickReferenceGrid = screen
      .getByRole('heading', { name: 'Terms at a glance' })
      .closest('.site-section__subhead')
      ?.nextElementSibling as HTMLElement | null;

    expect(quickReferenceGrid).toBeInTheDocument();
    expect(within(quickReferenceGrid!).getByRole('heading', { name: 'UTXO' })).toBeInTheDocument();
    expect(within(quickReferenceGrid!).getByRole('heading', { name: 'CashTokens' })).toBeInTheDocument();
  });
});

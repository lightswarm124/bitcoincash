import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CapabilityMatrix } from '@/components/CapabilityMatrix';
import { GraphicsTileGrid } from '@/components/GraphicsTileGrid';
import { PortalCards } from '@/components/PortalCards';
import { LogoGrid } from '@/components/LogoGrid';
import { ResourceGrid } from '@/components/ResourceGrid';
import { Timeline } from '@/components/Timeline';
import { SiteShell } from '@/components/SiteShell';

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

describe('PortalCards', () => {
  it('renders audience cards as links', () => {
    render(
      <PortalCards
        items={[
          {
            eyebrow: 'For exchanges',
            title: 'Exchanges',
            description: 'Integration overview.',
            href: '/exchanges/',
          },
        ]}
      />,
    );

    expect(screen.getByRole('link', { name: /exchanges/i })).toHaveAttribute('href', '/exchanges/');
  });
});

describe('CapabilityMatrix', () => {
  it('renders capability statuses', () => {
    render(
      <CapabilityMatrix
        columns={['A', 'B']}
        items={[
          { label: 'CashAddr', values: ['yes', 'partial'] },
        ]}
      />,
    );

    expect(screen.getByText('CashAddr')).toBeInTheDocument();
    expect(screen.getByText('yes')).toBeInTheDocument();
    expect(screen.getByText('partial')).toBeInTheDocument();
  });
});

describe('Timeline', () => {
  it('renders a timeline item', () => {
    render(
      <Timeline
        items={[
          { year: '2026', title: 'Upgrade', description: 'New consensus rules.' },
        ]}
      />,
    );

    expect(screen.getByText('2026')).toBeInTheDocument();
    expect(screen.getByText('Upgrade')).toBeInTheDocument();
  });
});

describe('ResourceGrid', () => {
  it('renders linked resource cards', () => {
    render(
      <ResourceGrid
        items={[
          {
            title: 'CashScript',
            href: 'https://cashscript.org/',
            description: 'Tooling.',
            category: 'Tooling',
            status: 'active',
            openSource: true,
            lastVerified: '2026-05-20',
          },
        ]}
      />,
    );

    expect(screen.getByRole('link', { name: /cashscript/i })).toHaveAttribute('href', 'https://cashscript.org/');
    expect(screen.getByText('Tooling')).toBeInTheDocument();
    expect(screen.getByText('active')).toBeInTheDocument();
  });
});

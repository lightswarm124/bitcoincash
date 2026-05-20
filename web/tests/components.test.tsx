import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GraphicsTileGrid } from '@/components/GraphicsTileGrid';
import { LogoGrid } from '@/components/LogoGrid';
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

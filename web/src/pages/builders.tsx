import { PortalHeader } from '@/components/PortalHeader';
import { ResourceGrid } from '@/components/ResourceGrid';
import { Section } from '@/components/Section';
import { SiteFooter } from '@/components/SiteFooter';
import { buildBuildersPageData } from '@/site/content';
import { getMessage } from '@/site/i18n';
import { createManifest } from '@/site/manifest';
import type { PageProps } from '@/site/types';

function BuildersPageView({ locale, messages, data }: PageProps<ReturnType<typeof buildBuildersPageData>>) {
  return (
    <>
      <PortalHeader locale={locale} activePage="builders" />
      <section className="hero hero--portal">
        <div className="hero__inner hero__inner--text">
          <div className="text-wrap">
            <div className="text-inner">
              <h1>{getMessage(messages, 'portal.builders.title', 'Builders')}</h1>
              <h2>{getMessage(messages, 'portal.builders.description', 'Start building low-fee applications on Bitcoin Cash with native tokens and programmable transactions.')}</h2>
            </div>
          </div>
        </div>
      </section>

      <div className="main-container">
        <Section className="site-section--text">
          <div className="text-blocks">
            <article className="text-block">
              <p className="question">What you can build</p>
              <p>Wallets, tokens, stablecoins, DEXs, crowdfunding, escrow, vaults, prediction markets, merchant tools, and airdrops.</p>
            </article>
            <article className="text-block">
              <p className="question">Core primitives</p>
              <p>CashTokens, BCMR metadata, CashAddr, covenants, introspection, BigInt, Pay to Script, bounded loops, functions, and bitwise operations.</p>
            </article>
          </div>
        </Section>

        <Section className="site-section--logos site-section--alt">
          <div className="site-section__heading">
            <h2>Developer tools</h2>
          </div>
          <ResourceGrid items={data.resources} />
        </Section>

        <SiteFooter />
      </div>
    </>
  );
}

export const buildersPage = createManifest({
  key: 'builders',
  slug: 'builders',
  localized: true,
  title: ({ messages }) => getMessage(messages, 'portal.builders.metaTitle', 'Bitcoin Cash - Builders'),
  description: ({ messages }) =>
    getMessage(
      messages,
      'portal.builders.metaDescription',
      'Developer resources for building on Bitcoin Cash.',
    ),
  getData: () => buildBuildersPageData(),
  render: BuildersPageView,
});

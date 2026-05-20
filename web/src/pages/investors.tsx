import { PortalHeader } from '@/components/PortalHeader';
import { Section } from '@/components/Section';
import { SiteFooter } from '@/components/SiteFooter';
import { Timeline } from '@/components/Timeline';
import { buildInvestorsPageData } from '@/site/content';
import { getMessage } from '@/site/i18n';
import { createManifest } from '@/site/manifest';
import type { PageProps } from '@/site/types';

function InvestorsPageView({ locale, messages, data }: PageProps<ReturnType<typeof buildInvestorsPageData>>) {
  return (
    <>
      <PortalHeader locale={locale} activePage="investors" />
      <section className="hero hero--portal">
        <div className="hero__inner hero__inner--text">
          <div className="text-wrap">
            <div className="text-inner">
              <h1>{getMessage(messages, 'portal.investors.title', 'Curious Investors')}</h1>
              <h2>{getMessage(messages, 'portal.investors.description', 'A factual overview of BCH as peer-to-peer money and a programmable UTXO network.')}</h2>
            </div>
          </div>
        </div>
      </section>

      <div className="main-container">
        <Section className="site-section--text">
          <div className="text-blocks">
            <article className="text-block">
              <p className="question">BCH thesis</p>
              <p>Bitcoin Cash keeps the payments thesis intact while expanding into native tokens and contract-driven applications.</p>
              <p>What changed since 2023 is mostly on-chain capability: CashTokens, wider VM limits, high-precision arithmetic, and the 2026 contract set.</p>
            </article>
            <article className="text-block">
              <p className="question">Risks and limitations</p>
              <p>Smaller developer ecosystem than Ethereum or Solana, uneven wallet support for newer BCH features, limited institutional awareness, liquidity fragmentation, and a need for better user-facing apps.</p>
            </article>
          </div>
        </Section>

        <Section className="site-section--text">
          <div className="site-section__heading">
            <h2>Upgrade timeline</h2>
          </div>
          <Timeline items={data.timeline} />
        </Section>

        <SiteFooter />
      </div>
    </>
  );
}

export const investorsPage = createManifest({
  key: 'investors',
  slug: 'investors',
  localized: true,
  title: ({ messages }) => getMessage(messages, 'portal.investors.metaTitle', 'Bitcoin Cash - Investors'),
  description: ({ messages }) =>
    getMessage(
      messages,
      'portal.investors.metaDescription',
      'A factual overview of Bitcoin Cash for curious investors.',
    ),
  getData: () => buildInvestorsPageData(),
  render: InvestorsPageView,
});

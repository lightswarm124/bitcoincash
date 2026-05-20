import { CapabilityMatrix } from '@/components/CapabilityMatrix';
import { PortalHeader } from '@/components/PortalHeader';
import { ResourceGrid } from '@/components/ResourceGrid';
import { Section } from '@/components/Section';
import { SiteFooter } from '@/components/SiteFooter';
import { buildExchangesPageData, exchangeChecklist, portalCapabilities } from '@/site/content';
import { getMessage } from '@/site/i18n';
import { createManifest } from '@/site/manifest';
import type { PageProps } from '@/site/types';

function ExchangesPageView({ locale, messages }: PageProps<ReturnType<typeof buildExchangesPageData>>) {
  return (
    <>
      <PortalHeader locale={locale} activePage="exchanges" />
      <section className="hero hero--portal">
        <div className="hero__inner hero__inner--text">
          <div className="text-wrap">
            <div className="text-inner">
              <h1>{getMessage(messages, 'portal.exchanges.title', 'Exchanges')}</h1>
              <h2>{getMessage(messages, 'portal.exchanges.description', 'Practical BCH integration guidance for exchange teams.')}</h2>
            </div>
          </div>
        </div>
      </section>

      <div className="main-container">
        <Section className="site-section--text">
          <div className="text-blocks">
            <article className="text-block">
              <p className="question">BCH at a glance</p>
              <p>Bitcoin Cash is a low-fee UTXO network with native token support, CashAddr, and active smart-contract development.</p>
            </article>
            <article className="text-block">
              <p className="question">Exchange integration checklist</p>
              {exchangeChecklist.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </article>
          </div>
        </Section>

        <Section className="site-section--text">
          <div className="site-section__heading">
            <h2>Network basics</h2>
          </div>
          <CapabilityMatrix
            columns={['Core', 'Token-aware', 'App-aware', 'Advanced']}
            items={portalCapabilities.slice(0, 8).map((item, index) => ({
              label: item.title,
              values: ['yes', 'partial', 'partial', index % 2 === 0 ? 'yes' : 'partial'],
            }))}
          />
        </Section>

        <Section className="site-section--logos site-section--alt">
          <div className="site-section__heading">
            <h2>Resources</h2>
          </div>
          <ResourceGrid items={buildExchangesPageData().resources} />
        </Section>

        <SiteFooter />
      </div>
    </>
  );
}

export const exchangesPage = createManifest({
  key: 'exchanges',
  slug: 'exchanges',
  localized: true,
  title: ({ messages }) => getMessage(messages, 'portal.exchanges.metaTitle', 'Bitcoin Cash - Exchange Integration'),
  description: ({ messages }) =>
    getMessage(
      messages,
      'portal.exchanges.metaDescription',
      'Practical Bitcoin Cash integration guidance for exchanges.',
    ),
  getData: () => buildExchangesPageData(),
  render: ExchangesPageView,
});

import { CapabilityMatrix } from '@/components/CapabilityMatrix';
import { PortalHeader } from '@/components/PortalHeader';
import { Section } from '@/components/Section';
import { SiteFooter } from '@/components/SiteFooter';
import { buildWalletProvidersPageData } from '@/site/content';
import { getMessage } from '@/site/i18n';
import { createManifest } from '@/site/manifest';
import type { PageProps } from '@/site/types';

function WalletProvidersPageView({ locale, messages, data }: PageProps<ReturnType<typeof buildWalletProvidersPageData>>) {
  return (
    <>
      <PortalHeader locale={locale} activePage="wallet-providers" />
      <section className="hero hero--portal">
        <div className="hero__inner hero__inner--text">
          <div className="text-wrap">
            <div className="text-inner">
              <h1>{getMessage(messages, 'portal.wallets.title', 'Wallet Providers')}</h1>
              <h2>{getMessage(messages, 'portal.wallets.description', 'Define BCH support clearly: basic send/receive is not the same as token and dApp support.')}</h2>
            </div>
          </div>
        </div>
      </section>

      <div className="main-container">
        <Section className="site-section--text">
          <div className="site-section__heading">
            <h2>Capability matrix</h2>
          </div>
          <CapabilityMatrix
            columns={['Basic BCH', 'Mobile wallet', 'Token wallet', 'dApp wallet']}
            items={data.matrix}
          />
        </Section>

        <Section className="site-section--text">
          <div className="text-blocks">
            <article className="text-block">
              <p className="question">What to verify before launch</p>
              <p>CashAddr handling, token receive and send flows, BCMR metadata, NFT commitments, and contract interaction should each be tested separately.</p>
              <p>Use clear warnings when a wallet does not support CashTokens or contract-aware flows.</p>
            </article>
          </div>
        </Section>

        <SiteFooter />
      </div>
    </>
  );
}

export const walletProvidersPage = createManifest({
  key: 'wallet-providers',
  slug: 'wallet-providers',
  localized: true,
  title: ({ messages }) => getMessage(messages, 'portal.wallets.metaTitle', 'Bitcoin Cash - Wallet Providers'),
  description: ({ messages }) =>
    getMessage(
      messages,
      'portal.wallets.metaDescription',
      'Wallet support guidance for Bitcoin Cash, CashTokens, BCMR metadata, and application connectivity.',
    ),
  getData: () => buildWalletProvidersPageData(),
  render: WalletProvidersPageView,
});

import { useMemo, useState } from "react";
import { LearnHeader } from "@/components/LearnHeader";
import { Section } from "@/components/Section";
import { SiteFooter } from "@/components/SiteFooter";
import { buildLearnData } from "@/site/content";
import { getMessage } from "@/site/i18n";
import { createManifest } from "@/site/manifest";
import { getPagePath, localizeHref } from "@/site/routing";
import type { LearnPageData, PageProps } from "@/site/types";

function LearnPageView({ locale, data, messages, languageLinks }: PageProps<LearnPageData>) {
  const [query, setQuery] = useState("");

  const title = getMessage(messages, "title.learn", "Learn Bitcoin Cash");
  const description = getMessage(
    messages,
    "meta.learn.description",
    "Understand BCH as peer-to-peer electronic cash, a low-fee payment network, and a programmable UTXO platform for native tokens and smart contracts.",
  );
  const resolveHref = (href: string) => localizeHref(href, locale) ?? href;

  const filteredPreviewCards = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return data.previewCards;
    }

    return data.previewCards.filter((card) => {
      const haystack = [card.title, card.copy, card.cta, card.tags.join(" "), ...(card.references?.map((reference) => reference.label) ?? [])]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [data.previewCards, query]);

  return (
    <>
      <LearnHeader locale={locale} messages={messages} languageLinks={languageLinks ?? []} />

      <section className="hero hero--learn" data-section="home">
        <div className="hero__background hero__background--learn" />
        <div className="hero__inner hero__inner--learn">
          <div className="hero__content hero__content--learn">
            <p className="hero__eyebrow">Start here</p>
            <h1 className="hero__lead hero__lead--learn">{title}</h1>
            <p className="hero__supporting-copy hero__supporting-copy--learn">
              {description}
            </p>
            <div className="hero__actions" aria-label="Primary learn actions">
              <a className="button button--primary" href={resolveHref("/ecosystem/#ecosystem-wallets")}>
                Get a wallet
              </a>
              <a className="button button--secondary" href={getPagePath("ecosystem", locale)}>
                Explore ecosystem
              </a>
              <a className="button button--secondary" href="#development">
                Build on BCH
              </a>
            </div>
          </div>
          <div className="hero__panel hero__panel--learn">
            <div className="hero__panel-grid">
              <div>
                <strong>Self-custody</strong>
                <span>Users control their own keys.</span>
              </div>
              <div>
                <strong>Low fees</strong>
                <span>Payments stay practical for daily use.</span>
              </div>
              <div>
                <strong>CashTokens</strong>
                <span>Native fungible and non-fungible assets.</span>
              </div>
              <div>
                <strong>Open development</strong>
                <span>Upgrades are discussed in public.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="main-container" id="learn-section">
        <Section
          id="start-here"
          dataSection="start-here"
          className="site-section--cards site-section--learn-start"
          eyebrow="Start here"
          title="Three things to know first"
          description="Bitcoin Cash is easiest to understand by thinking about ownership, speed, and direct payments."
        >
          <div className="learn-start-grid">
            <article className="learn-start-card">
              <h3>Hold your own money</h3>
              <p>
                Bitcoin Cash is self-custodial by default. A wallet lets you control your own keys and send BCH directly to another person or business.
              </p>
            </article>
            <article className="learn-start-card">
              <h3>Send globally</h3>
              <p>
                BCH transactions can be sent across borders without payment intermediaries, bank hours, or account approvals.
              </p>
            </article>
            <article className="learn-start-card">
              <h3>Build on-chain</h3>
              <p>
                Developers can build applications using BCH-native tokens, covenants, smart contracts, and low-fee transactions.
              </p>
            </article>
          </div>
        </Section>

        <Section
          id="concepts"
          dataSection="concepts"
          className="site-section--cards"
          eyebrow="Concepts"
          title="Core Bitcoin Cash concepts"
          description="Plain-English explanations for the terms that appear throughout the site."
        >
          <div className="site-section__subhead">
            <h3>Terms at a glance</h3>
            <p>Short definitions for the BCH terms that come up most often.</p>
          </div>
          <div className="learn-card-grid">
            {data.quickReference.map((item) => (
              <article key={item.term} className="learn-card learn-card--preview">
                <h3>{item.term}</h3>
                <p>{item.copy}</p>
                <a className="button button--secondary button--small" href={resolveHref(item.href)}>
                  {item.cta}
                </a>
              </article>
            ))}
          </div>
          <div className="learn-card-grid learn-card-grid--concepts">
            {data.concepts.map((item) => (
              <article key={item.id} id={item.id} className="learn-card">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                {item.references?.length ? (
                  <div className="learn-card__links">
                    {item.references.map((reference) => (
                      <a key={reference.href} href={reference.href} target="_blank" rel="noopener noreferrer">
                        {reference.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="learn-cards"
          dataSection="learn-cards"
          className="site-section--cards"
          eyebrow="Learn Bitcoin Cash"
          title="What to read next"
          description="A set of focused entry points for users, merchants, builders, and researchers."
        >
          <div className="learn-search">
            <label>
              <span className="sr-only">Search learn topics</span>
              <input
                type="search"
                placeholder="Search topics, tags, or references"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          </div>
          <div className="learn-card-grid">
            {filteredPreviewCards.map((card) => (
              <article key={card.title} className="learn-card learn-card--preview">
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
                <div className="learn-card__tags" aria-label={`${card.title} tags`}>
                  {card.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a className="button button--secondary button--small" href={card.href}>
                  {card.cta}
                </a>
                {card.references?.length ? (
                  <div className="learn-card__links">
                    {card.references.map((reference) => (
                      <a
                        key={reference.href}
                        href={resolveHref(reference.href)}
                        target={reference.href.startsWith("http") ? "_blank" : undefined}
                        rel={reference.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {reference.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="upgrades"
          dataSection="upgrades"
          className="site-section--cards"
          eyebrow="Recent upgrades"
          title="Protocol upgrades from 2023 to 2026"
          description="The current BCH narrative is shaped by recent activation cycles. These summaries stay intentionally plain-English."
        >
          <div className="learn-timeline">
            {data.upgrades.map((item) => (
              <article key={item.year} className="learn-timeline-card">
                <p className="learn-timeline-card__year">{item.year}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <div className="learn-card__links">
                  {item.references.map((reference) => (
                    <a
                      key={reference.href}
                      href={resolveHref(reference.href)}
                      target={reference.href.startsWith("http") ? "_blank" : undefined}
                      rel={reference.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {reference.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="paths"
          dataSection="paths"
          className="site-section--cards"
          eyebrow="Choose your path"
          title="What kind of BCH visitor are you?"
          description="These entry points help different audiences find the right next step."
        >
          <div className="learn-path-grid">
            {data.paths.map((item) => (
              <article key={item.title} className="learn-path-card">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <div className="learn-card__links">
                  {item.links.map((link) => (
                    <a
                      key={link.href}
                      href={resolveHref(link.href)}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="development"
          dataSection="resources"
          className="site-section--cards"
          eyebrow="Developer resources"
          title="What can developers build?"
          description="Examples include wallets, merchant tools, token issuers, DEXs, stablecoin systems, vaults, crowdfunds, and research prototypes."
        >
          <div className="learn-resource-grid">
            {data.resources.map((item) => (
              <a
                key={item.href}
                className="learn-resource-card"
                href={resolveHref(item.href)}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </a>
            ))}
          </div>
        </Section>

        <Section
          id="faq"
          dataSection="faq"
          className="site-section--text site-section--faq"
          eyebrow="FAQ"
          title="Common questions"
          description="Short answers for first-time visitors and people comparing BCH to other payment systems."
        >
          <div className="text-blocks">
            {data.faq.map((item) => (
              <article key={item.question} className="text-block">
                <p className="question">{item.question}</p>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section
          dataSection="sources"
          className="site-section--cards"
          eyebrow="Sources"
          title="References used on this page"
          description="Official docs and BCH research links that support the educational copy."
        >
          <div className="learn-sources">
            {data.sources.map((source) => (
              <a key={source.href} href={resolveHref(source.href)} target="_blank" rel="noopener noreferrer">
                {source.label}
              </a>
            ))}
          </div>
        </Section>

        <SiteFooter showTelegram />
      </div>
    </>
  );
}

export const learnPage = createManifest<LearnPageData>({
  key: "learn",
  slug: "learn",
  localized: true,
  title: ({ messages }) => getMessage(messages, "title.learn", "Learn Bitcoin Cash"),
  description: ({ messages }) =>
    getMessage(
      messages,
      "meta.learn.description",
      "Understand BCH as peer-to-peer electronic cash, a low-fee payment network, and a programmable UTXO platform for native tokens and smart contracts.",
    ),
  getData: () => buildLearnData(),
  render: LearnPageView,
});

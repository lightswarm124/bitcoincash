import { EcosystemDirectory } from "@/components/EcosystemDirectory";
import { FeatureGrid } from "@/components/FeatureGrid";
import { HomeHeader } from "@/components/HomeHeader";
import { HomeHero } from "@/components/HomeHero";
import { Section } from "@/components/Section";
import { SiteFooter } from "@/components/SiteFooter";
import { buildHomeData } from "@/site/content";
import { buildEcosystemPreviewSections } from "@/site/ecosystem";
import { getArray, getMessage, getObjectArray } from "@/site/i18n";
import { createManifest } from "@/site/manifest";
import { getPagePath, localizeHref } from "@/site/routing";
import type {
  FeatureItem,
  HomePageData,
  PageProps,
  QuestionAnswer,
} from "@/site/types";

interface RawQuestionAnswer {
  question?: unknown;
  answer?: unknown;
  benefit?: unknown;
  descrip?: unknown;
}

const proofItems: FeatureItem[] = [
  {
    icon: "bolt",
    title: "Payments",
    description: "Send globally for pennies.",
  },
  {
    icon: "cubes",
    title: "CashTokens",
    description: "Native fungible and non-fungible assets.",
  },
  {
    icon: "check",
    title: "CashVM",
    description: "Covenant-style smart contracts on BCH.",
  },
  {
    icon: "thumbs-up",
    title: "ABLA",
    description: "Adaptive blockspace scaling with demand.",
  },
  {
    icon: "lock",
    title: "Open network",
    description: "No gatekeeper, no account, no sign-up.",
  },
  {
    icon: "arrow-down",
    title: "Low fees",
    description: "Fees are usually well under a cent.",
  },
];

const defaultAbout = [
  "Bitcoin Cash is decentralized, peer-to-peer electronic cash. It is designed for everyday payments, savings, commerce, and open financial applications.",
  "BCH keeps fees low by scaling on-chain, while recent upgrades expanded what developers can build directly on the network. The site highlights current BCH-native projects first and preserves legacy ecosystem entries for reference.",
];

const defaultFaq: QuestionAnswer[] = [
  {
    question: "What is Bitcoin Cash?",
    answers: [
      "Bitcoin Cash is peer-to-peer electronic cash designed for fast, low-fee payments and open financial applications.",
    ],
  },
  {
    question: "How is Bitcoin Cash different from Bitcoin?",
    answers: [
      "Bitcoin Cash focuses on low-cost on-chain payments and scalable blockspace, while preserving the same UTXO lineage and 21 million supply model.",
    ],
  },
  {
    question: "What are CashTokens?",
    answers: [
      "CashTokens add native fungible and non-fungible asset support to Bitcoin Cash, enabling tokens and dApps at the protocol level.",
    ],
  },
  {
    question: "Can developers build smart contracts on BCH?",
    answers: [
      "Yes. BCH supports covenant-style contract development with tools such as CashScript, Libauth, Bitauth IDE, Fulcrum, and Chaingraph.",
    ],
  },
];

const audienceCards = [
  {
    title: "Use money without gatekeepers.",
    description:
      "Send and receive BCH globally, hold your own funds, and pay with low fees from a self-custody wallet.",
    href: "#use-bch",
    cta: "Choose a wallet",
  },
  {
    title: "Accept payments with lower friction.",
    description:
      "Bitcoin Cash payments are global, final, and inexpensive, with merchant tools available for online and in-person businesses.",
    href: "#use-bch",
    cta: "Accept BCH",
  },
  {
    title: "Build apps on scalable UTXO rails.",
    description:
      "Use CashTokens, CashScript, Libauth, Fulcrum, and Chaingraph to build wallets, dApps, payment flows, vaults, and DeFi systems.",
    href: "#build",
    cta: "Start building",
  },
  {
    title: "Follow decentralized protocol development.",
    description:
      "Bitcoin Cash upgrades are coordinated through open research, public review, multiple node teams, and the CHIP process.",
    href: "#learn",
    cta: "Visit research",
  },
];

const buildCards = [
  {
    title: "CashTokens",
    description: "Native fungible and non-fungible assets on BCH.",
    href: "https://cashtokens.org/",
  },
  {
    title: "CashScript",
    description: "High-level smart contract language for BCH.",
    href: "https://cashscript.org/",
  },
  {
    title: "Libauth",
    description: "TypeScript/JavaScript wallet and transaction tooling.",
    href: "https://github.com/bitauth/libauth",
  },
  {
    title: "Bitauth IDE",
    description: "Contract and template development environment.",
    href: "https://ide.bitauth.com/",
  },
  {
    title: "Fulcrum",
    description: "Electrum server infrastructure for BCH apps.",
    href: "https://github.com/cculianu/Fulcrum",
  },
  {
    title: "Chaingraph",
    description: "GraphQL blockchain indexing for BCH data.",
    href: "https://chaingraph.cash/",
  },
  {
    title: "Mainnet.cash",
    description: "JavaScript/TypeScript BCH app SDK.",
    href: "https://mainnet.cash/",
  },
  {
    title: "Bitcoin Cash Research",
    description: "Protocol research and CHIP discussion.",
    href: "https://bitcoincashresearch.org/",
  },
];

const advancedResearch = [
  {
    title: "Quantumroot",
    description: "Advanced research for quantum-secure vault ideas.",
    href: "https://github.com/bitjson/quantumroot/",
  },
  {
    title: "Quantumroot notes",
    description: "Supporting research and discussion for advanced readers.",
    href: "https://blog.bitjson.com/quantumroot/",
  },
];

function asString(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : fallback;
}

function asParagraphs(
  messages: Record<string, unknown>,
  path: string,
  fallback: string[],
): string[] {
  const paragraphs = getArray(messages, path);

  return paragraphs.length > 0 ? paragraphs : fallback;
}

function asQuestionAnswers(
  messages: Record<string, unknown>,
  path: string,
  fallback: QuestionAnswer[],
): QuestionAnswer[] {
  const items = getObjectArray<RawQuestionAnswer>(messages, path);

  if (!items.length) {
    return fallback;
  }

  return items
    .map((item, index) => {
      const question = asString(
        item.question ?? item.benefit,
        fallback[index % Math.max(fallback.length, 1)]?.question ?? "",
      );

      const answerSource = Array.isArray(item.answer)
        ? item.answer
        : Array.isArray(item.descrip)
          ? item.descrip
          : [];
      const answers = answerSource
        .filter(
          (entry): entry is string =>
            typeof entry === "string" && entry.trim().length > 0,
        )
        .map((entry) => entry.trim());

      return {
        question,
        answers:
          answers.length > 0
            ? answers
            : (fallback[index % Math.max(fallback.length, 1)]?.answers ?? []),
      };
    })
    .filter((item) => item.question.length > 0 && item.answers.length > 0);
}

function renderParagraphs(paragraphs: string[]) {
  return paragraphs.map((paragraph, index) => (
    <p
      key={`${index}:${paragraph}`}
      dangerouslySetInnerHTML={{ __html: paragraph }}
    />
  ));
}

function renderQuestions(items: QuestionAnswer[]) {
  return items.map((item) => (
    <article key={item.question} className="text-block">
      <p className="question">{item.question}</p>
      {item.answers.map((answer, index) => (
        <p
          key={`${item.question}:${index}`}
          dangerouslySetInnerHTML={{ __html: answer }}
        />
      ))}
    </article>
  ));
}

function HomePageView({
  locale,
  data,
  messages,
  languageLinks,
}: PageProps<HomePageData>) {
  const eyebrow = getMessage(
    messages,
    "layout.eyebrow",
    "Bitcoin Cash for 2026",
  );
  const lead = getMessage(
    messages,
    "layout.lead",
    "Peer-to-peer electronic cash, upgraded for 2026.",
  );
  const supportingCopy = getMessage(
    messages,
    "layout.supporting_copy",
    "Bitcoin Cash combines fast, low-fee global payments with native tokens, smart contracts, and a growing builder ecosystem — all on a decentralized proof-of-work network.",
  );
  const loadingLabel = getMessage(messages, "layout.loading", "Loading...");
  const aboutLabel = getMessage(messages, "sections.about", "What is Bitcoin Cash?");
  const useLabel = getMessage(messages, "sections.wallets", "Use BCH");
  const ecosystemLabel = getMessage(messages, "sections.ecosystem", "Ecosystem");
  const learnLabel = getMessage(messages, "sections.learn", "Learn Bitcoin Cash");
  const faqLabel = getMessage(messages, "sections.faq", "FAQ");

  const featureItems = proofItems;
  const aboutParagraphs = asParagraphs(messages, "content.about", defaultAbout);
  const faqItems = asQuestionAnswers(messages, "content.faq", defaultFaq);
  const learnCards = data.learn.previewCards;
  const ecosystemPreview = buildEcosystemPreviewSections(data.ecosystem);
  const previewLink = getPagePath("ecosystem", locale);
  const resolveHref = (href: string) => localizeHref(href, locale) ?? href;
  const primaryActions = [
    {
      label: "Get a Wallet",
      href: `${previewLink}#ecosystem-wallets`,
      primary: true,
    },
    {
      label: "Explore the Ecosystem",
      href: previewLink,
    },
    {
      label: "Build on BCH",
      href: "#build",
    },
  ];

  return (
    <>
      <HomeHeader
        locale={locale}
        messages={messages}
        languageLinks={languageLinks ?? []}
      />
      <HomeHero
        eyebrow={eyebrow}
        lead={lead}
        supportingCopy={supportingCopy}
        loadingLabel={loadingLabel}
        logoAlt="Bitcoin Cash"
        primaryActions={primaryActions}
        proofPoints={[
          { label: "Payments", value: "Fees under a penny" },
          { label: "CashTokens", value: "Native assets" },
          { label: "CashVM", value: "Programmable UTXO" },
          { label: "ABLA", value: "Adaptive blocksize" },
          { label: "Supply", value: "21M fixed" },
          { label: "Network", value: "Proof-of-work" },
        ]}
      />

      <div className="main-container" id="home-section">
        <Section
          dataSection="proof"
          id="proof-section"
          className="site-section--tight site-section--proof"
          title="Quick proof points"
          description="A fast scan of the core BCH value proposition."
        >
          <FeatureGrid items={featureItems} className="feature-grid--proof" />
        </Section>

        <Section
          dataSection="about"
          id="about-section"
          className="site-section--text site-section--narrative"
          title={aboutLabel}
          description="A concise overview for new users, merchants, builders, and researchers."
        >
          <div className="text-blocks">{renderParagraphs(aboutParagraphs)}</div>
        </Section>

        <Section
          dataSection="audience"
          id="audience-section"
          className="site-section--cards site-section--audience"
          title="Built for different audiences"
          description="Separate paths for people who want to use BCH today, accept it, build with it, or research the protocol."
        >
          <div className="audience-grid">
            {audienceCards.map((card) => (
              <article key={card.title} className="audience-card">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <a className="button button--secondary button--small" href={card.href}>
                  {card.cta}
                </a>
              </article>
            ))}
          </div>
        </Section>

        <Section
          dataSection="use-bch"
          id="use-bch"
          className="site-section--cards"
          title={useLabel}
          description="Start with a self-custody wallet, get BCH from an exchange or swap service, and use it for payments, savings, commerce, or on-chain applications."
        >
          <div className="use-steps">
            <article className="step-card">
              <span>1</span>
              <h3>Get a wallet</h3>
              <p>Choose a self-custody wallet with BCH support.</p>
            </article>
            <article className="step-card">
              <span>2</span>
              <h3>Get BCH</h3>
              <p>Use an exchange or swap service to acquire BCH.</p>
            </article>
            <article className="step-card">
              <span>3</span>
              <h3>Use it</h3>
              <p>Send, save, spend, or build with BCH.</p>
            </article>
          </div>
        </Section>

        <Section
          dataSection="learn"
          id="learn"
          className="site-section--cards site-section--learn-preview"
          eyebrow="Start here"
          title={learnLabel}
          description="Bitcoin Cash is peer-to-peer electronic cash with low fees, native tokens, and programmable contracts. Learn how BCH works, what changed in recent upgrades, and where to go next."
        >
          <div className="learn-card-grid">
            {learnCards.map((card) => (
              <article key={card.title} className="learn-card learn-card--preview">
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
                <div className="learn-card__tags" aria-label={`${card.title} tags`}>
                  {card.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a className="button button--secondary button--small" href={resolveHref(card.href)}>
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
          <div className="learn-preview-cta">
            <a className="button button--primary" href={getPagePath("learn", locale)}>
              Open the full learn page
            </a>
          </div>
        </Section>

        <Section
          dataSection="build"
          id="build"
          className="site-section--cards site-section--build"
          title="Build on low-fee, programmable UTXO rails"
          description="Bitcoin Cash gives developers native tokens, covenant-style contracts, low-cost transactions, scalable blockspace, and open infrastructure."
        >
          <div className="build-grid">
            {buildCards.map((card) => (
              <article key={card.title} className="build-card">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <a href={card.href} target="_blank" rel="noopener noreferrer">
                  Visit project
                </a>
              </article>
            ))}
          </div>
          <div className="advanced-research">
            <h3>Emerging R&amp;D</h3>
            <div className="build-grid build-grid--compact">
              {advancedResearch.map((item) => (
                <article key={item.title} className="build-card build-card--compact">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    Reference
                  </a>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section
          dataSection="ecosystem-preview"
          id="ecosystem-preview-section"
          className="site-section--ecosystem-preview"
          title={ecosystemLabel}
          description="A curated preview of active BCH-native areas. The full directory preserves every existing entry, including legacy and unverified listings."
        >
          <EcosystemDirectory sections={ecosystemPreview} />
          <div className="ecosystem-preview-cta">
            <a className="button button--primary" href={previewLink}>
              View full ecosystem directory
            </a>
          </div>
        </Section>

        <Section
          dataSection="faq"
          id="faq-section"
          className="site-section--text site-section--faq"
          title={faqLabel}
          description="Quick answers to the questions most people ask when they first arrive."
        >
          <div className="text-blocks">{renderQuestions(faqItems)}</div>
        </Section>

        <SiteFooter showTelegram />
      </div>
    </>
  );
}

export const homePage = createManifest<HomePageData>({
  key: "home",
  slug: "",
  localized: true,
  title: ({ messages }) =>
    getMessage(
      messages,
      "title.index",
      "Bitcoin Cash (BCH) - Peer-to-Peer Electronic Cash",
    ),
  description: ({ messages }) =>
    getMessage(
      messages,
      "meta.index.description",
      "Bitcoin Cash combines fast, low-fee global payments with native CashTokens, smart contracts, and a decentralized builder ecosystem.",
    ),
  getData: () => buildHomeData(),
  render: HomePageView,
});

import { FeatureGrid } from '@/components/FeatureGrid';
import { HomeHeader } from '@/components/HomeHeader';
import { HomeHero } from '@/components/HomeHero';
import { LogoGrid } from '@/components/LogoGrid';
import { Section } from '@/components/Section';
import { SiteFooter } from '@/components/SiteFooter';
import { buildHomeData } from '@/site/content';
import { getArray, getMessage, getObjectArray } from '@/site/i18n';
import { createManifest } from '@/site/manifest';
import type { FeatureItem, HomePageData, PageProps, QuestionAnswer } from '@/site/types';

interface RawFeatureItem {
  title?: unknown;
  description?: unknown;
}

interface RawQuestionAnswer {
  question?: unknown;
  answer?: unknown;
  benefit?: unknown;
  descrip?: unknown;
}

const defaultFeatures: FeatureItem[] = [
  { icon: 'bolt', title: 'Fast', description: 'Transact in seconds. Get confirmed in minutes.' },
  { icon: 'thumbs-up', title: 'Reliable', description: 'A network that runs without congestion.' },
  { icon: 'arrow-down', title: 'Low Fees', description: 'Send money globally for pennies.' },
  { icon: 'check', title: 'Simple', description: 'No accounts. No sign-ups. Just send and receive.' },
  { icon: 'cubes', title: 'Stable', description: 'Running continuously since 2017 with zero downtime.' },
  { icon: 'lock', title: 'Secure', description: 'Protected by battle-tested SHA-256 proof-of-work.' },
];

const defaultAbout = [
  'Bitcoin Cash is fast, affordable, and borderless electronic cash. With transaction fees under a penny and confirmations in seconds, it works the way money should, for everyone, everywhere.',
  "Whether you're sending money across the world, paying at a local shop, or building the next great app, Bitcoin Cash delivers the speed and reliability that digital commerce demands. Download a wallet and experience sound money firsthand.",
];

const defaultWhy: QuestionAnswer[] = [
  {
    question: 'Send Money Anywhere In the World, Almost for Free',
    answers: [
      'With Bitcoin Cash, you can send money to anyone, anywhere in the world, 24 hours a day, 365 days a year. Like the Internet itself, the network is always on. No transaction is too big or too small. And you never need anyone\'s permission or approval.',
    ],
  },
  {
    question: 'Be Your Own Bank and Have Full Control Over Your Money',
    answers: [
      'When you hold Bitcoin Cash, you hold your own money, not a promise from a bank. No institution can freeze your account, block your transactions, or seize your funds. History has shown that bank deposits are only as safe as the policies of the day. Bitcoin Cash gives you full, sovereign control over your funds, accessible from anywhere in the world.',
    ],
  },
  {
    question: 'A Scarce Digital Currency with a Known, Fixed Supply',
    answers: [
      'The Bitcoin Cash protocol ensures there will never be more than 21 million coins in existence. Unlike government-issued currencies, which can be printed without limit, Bitcoin Cash has a fixed supply, making it a form of sound money designed to hold its value over time.',
    ],
  },
  {
    question: 'Protect Your Financial Privacy',
    answers: [
      "Bitcoin Cash provides greater financial privacy than traditional payment systems like bank transfers and credit card payments. With no central authority monitoring your transactions, you have more control over your personal financial information. As with any tool, the level of privacy depends on how it's used. Learn more about best practices to make the most of it.",
    ],
  },
  {
    question: 'Built-In Token Support',
    answers: [
      'With CashTokens, Bitcoin Cash natively supports both fungible and non-fungible tokens directly on the blockchain. Build decentralized applications, issue digital assets, or create new token-powered projects, all secured by the same proof-of-work that protects Bitcoin Cash itself.',
    ],
  },
  {
    question: 'Support Freedom Worldwide',
    answers: [
      "Bitcoin Cash is a permissionless, open network. Anyone can participate without needing approval from a gatekeeper. It's decentralized, voluntary, and accessible to all. As adoption grows, Bitcoin Cash continues to expand economic opportunity for people around the world.",
    ],
  },
];

const defaultBenefits: QuestionAnswer[] = [
  {
    question: 'Ultra Low Fees',
    answers: [
      'The network fee for a typical Bitcoin Cash transaction is less than one penny. Merchant processors can convert BCH to local currency at rates far lower than credit card processing fees.',
    ],
  },
  {
    question: 'No Chargebacks',
    answers: [
      "Bitcoin Cash transactions are final once confirmed. Merchants don't face unexpected voids, refunds, or chargeback fraud, a significant cost savings compared to credit card processing.",
    ],
  },
  {
    question: 'Global Reach',
    answers: [
      'Bitcoin Cash works the same everywhere. No currency conversion, no international wire fees, no banking hours. Accept payments from customers in any country, 24/7, with the same low fees.',
    ],
  },
  {
    question: 'Easy Integration',
    answers: [
      'Accept Bitcoin Cash through a growing ecosystem of payment processors, point-of-sale solutions, and open-source tools. Integration is straightforward whether you run an online store, a brick-and-mortar shop, or a freelance business.',
    ],
  },
];

const defaultFaq: QuestionAnswer[] = [];

const defaultHistory = [
  'In October 2008, Satoshi Nakamoto published the whitepaper <a target="_blank" rel="noopener" href="https://bitcoincash.org/bitcoin.pdf"><strong><q>Bitcoin: A Peer to Peer Electronic Cash System</q></strong></a>. The following year, the Bitcoin network launched and operated smoothly with low fees and fast, reliable transactions.',
  'As Bitcoin grew in popularity, a debate emerged within the community over how to scale the network. One side favored keeping blocks small and positioning Bitcoin as a settlement layer. The other believed in scaling on-chain to preserve its utility as everyday electronic cash.',
  'On August 1st, 2017, the chain split at block 478558 and Bitcoin Cash was born, carrying forward the vision of affordable, peer-to-peer electronic cash for the world.',
  'Since then, Bitcoin Cash has continued to evolve. CashTokens brought fungible and non-fungible tokens natively to the protocol in 2023, and the Adaptive Block Limit Algorithm (ABLA) activated in 2024, allowing the network to scale dynamically with demand.',
];

const defaultDevelopment = [
  'With multiple independent teams of developers providing software implementations, the future is secure. Bitcoin Cash is resistant to political and social attacks on protocol development. No single group or project can control it. Multiple implementations also provide redundancy to ensure that the network retains 100% uptime.',
  'The <a href="https://bitcoincashresearch.org" target="_blank" rel="noopener">bitcoincashresearch.org</a> website is a good venue for making proposals for changes that require coordination across development teams. For those wishing to implement changes to the Bitcoin Cash protocol, it is recommended to seek early peer-review and engage collaboratively with other developers.',
  'If you are interested in helping with translations, then please check out our <a href="https://crowdin.com/project/bitcoin-cash" target="_blank" rel="noopener">CrowdIn project</a>. Remember, we only accept human translations, any automated translations will be rejected.',
];

function asString(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : fallback;
}

function asParagraphs(messages: Record<string, unknown>, path: string, fallback: string[]): string[] {
  const paragraphs = getArray(messages, path);

  return paragraphs.length > 0 ? paragraphs : fallback;
}

function asFeatureItems(messages: Record<string, unknown>, featureIcons: HomePageData['featureIcons']): FeatureItem[] {
  const items = getObjectArray<RawFeatureItem>(messages, 'features');

  if (!items.length) {
    return defaultFeatures;
  }

  return items.map((item, index) => ({
    icon: featureIcons[index] ?? defaultFeatures[index % defaultFeatures.length]!.icon,
    title: asString(item.title, defaultFeatures[index % defaultFeatures.length]!.title),
    description: asString(item.description, defaultFeatures[index % defaultFeatures.length]!.description),
  }));
}

function asQuestionAnswers(messages: Record<string, unknown>, path: string, fallback: QuestionAnswer[]): QuestionAnswer[] {
  const items = getObjectArray<RawQuestionAnswer>(messages, path);

  if (!items.length) {
    return fallback;
  }

  return items
    .map((item, index) => {
      const question = asString(
        item.question ?? item.benefit,
        fallback[index % Math.max(fallback.length, 1)]?.question ?? '',
      );

      const answerSource = Array.isArray(item.answer) ? item.answer : Array.isArray(item.descrip) ? item.descrip : [];
      const answers = answerSource
        .filter((entry): entry is string => typeof entry === 'string' && entry.trim().length > 0)
        .map((entry) => entry.trim());

      return {
        question,
        answers: answers.length > 0 ? answers : fallback[index % Math.max(fallback.length, 1)]?.answers ?? [],
      };
    })
    .filter((item) => item.question.length > 0 && item.answers.length > 0);
}

function renderParagraphs(paragraphs: string[]) {
  return paragraphs.map((paragraph, index) => (
    <p key={`${index}:${paragraph}`} dangerouslySetInnerHTML={{ __html: paragraph }} />
  ));
}

function renderQuestions(items: QuestionAnswer[]) {
  return items.map((item) => (
    <article key={item.question} className="text-block">
      <p className="question">{item.question}</p>
      {item.answers.map((answer, index) => (
        <p key={`${item.question}:${index}`} dangerouslySetInnerHTML={{ __html: answer }} />
      ))}
    </article>
  ));
}

function HomePageView({ locale, data, messages, languageLinks }: PageProps<HomePageData>) {
  const lead = getMessage(messages, 'layout.lead', 'Peer-to-Peer Electronic Cash');
  const logoAlt = getMessage(messages, 'layout.bitcoin_cash', 'Bitcoin Cash');
  const loadingLabel = getMessage(messages, 'layout.loading', 'Loading...');
  const joinChatLabel = getMessage(messages, 'layout.join_chat', 'Join the chat');
  const joinChatHref = 'https://t.me/bitcoincash';
  const bestMoneyLabel = getMessage(messages, 'headings.best_money', 'The Best Money in the World');
  const whyUseLabel = getMessage(messages, 'headings.why_use', 'Why Use Bitcoin Cash?');
  const walletsLabel = getMessage(messages, 'sections.wallets', 'Wallets');
  const faqLabel = getMessage(messages, 'sections.faq', 'FAQ');
  const nodesLabel = getMessage(messages, 'sections.nodes', 'Nodes');

  const featureItems = asFeatureItems(messages, data.featureIcons);
  const aboutParagraphs = asParagraphs(messages, 'content.about', defaultAbout);
  const faqItems = asQuestionAnswers(messages, 'content.faq', defaultFaq);
  const whyItems = asQuestionAnswers(messages, 'content.why', defaultWhy);
  const benefitItems = asQuestionAnswers(messages, 'content.benefits', defaultBenefits);
  const historyParagraphs = asParagraphs(messages, 'content.history', defaultHistory);
  const developmentParagraphs = asParagraphs(messages, 'content.development', defaultDevelopment);
  const showBenefitsLink = whyItems.length > 0;
  const showFaqSection = faqItems.length > 0;
  const sectionNavLabel = showBenefitsLink ? whyUseLabel : faqLabel;

  return (
    <>
      <HomeHeader locale={locale} messages={messages} languageLinks={languageLinks ?? []} />
      <HomeHero
        lead={lead}
        logoAlt={logoAlt}
        loadingLabel={loadingLabel}
        joinChatHref={joinChatHref}
        joinChatLabel={joinChatLabel}
      />

      <div className="main-container" id="home-section">
        <Section dataSection="about" id="about-section" className="site-section--tight">
          <div className="feature-grid-wrap">
            <FeatureGrid items={featureItems} />
          </div>
        </Section>

        <a href="#about" id="about" />
        <Section dataSection="about2" id="about2-section" className="site-section--text" title={bestMoneyLabel}>
          <div className="text-blocks">
            {renderParagraphs(aboutParagraphs)}
          </div>
        </Section>

        <a href="#wallets" id="wallets" />
        <Section dataSection="wallets" id="wallets-section" className="site-section--logos">
          <div className="site-section__heading">
            <h2>{walletsLabel}</h2>
          </div>
          <LogoGrid items={data.wallets} columns={4} />
        </Section>

        {showFaqSection ? (
          <>
            <a href="#faq" id="faq" />
            <Section dataSection="faq" id="faq-section" className="site-section--text">
              <div className="site-section__heading">
                <h2>{faqLabel}</h2>
              </div>
              <div className="text-blocks">{renderQuestions(faqItems)}</div>
            </Section>
          </>
        ) : null}

        <a href="#why" id="why" />
        <Section dataSection="why" id="why-section" className="site-section--text">
          <div className="site-section__heading">
            <h2>{sectionNavLabel}</h2>
          </div>
          <div className="text-blocks">{renderQuestions(whyItems)}</div>
        </Section>

        <Section dataSection="benefits" id="merchant-benefits-section" className="site-section--text">
          <div className="site-section__heading">
            <h2>{getMessage(messages, 'headings.benefits', 'Benefits for Merchants')}</h2>
          </div>
          <div className="text-blocks">{renderQuestions(benefitItems)}</div>
        </Section>

        <Section dataSection="history" id="history-section" className="site-section--text">
          <div className="site-section__heading">
            <h2>{getMessage(messages, 'headings.history', 'The History of Bitcoin Cash')}</h2>
          </div>
          <div className="text-blocks">{renderParagraphs(historyParagraphs)}</div>
        </Section>

        <Section dataSection="development" id="development-section" className="site-section--text">
          <div className="site-section__heading">
            <h2>{getMessage(messages, 'headings.development', 'Decentralized Development')}</h2>
          </div>
          <div className="text-blocks">{renderParagraphs(developmentParagraphs)}</div>
        </Section>

        <a href="#nodes" id="nodes" />
        <Section dataSection="nodes" id="nodes-section" className="site-section--logos site-section--alt">
          <div className="site-section__heading">
            <h2>{nodesLabel}</h2>
          </div>
          <LogoGrid items={data.nodes} columns={3} />
        </Section>

        <a href="#services" id="services" />
        <Section dataSection="services" id="services-section" className="site-section--logos site-section--alt">
          <div className="site-section__heading">
            <h2>{getMessage(messages, 'headings.services', 'Services')}</h2>
          </div>
          <LogoGrid items={data.services} columns={4} />
        </Section>

        <a href="#explorers" id="explorers" />
        <Section dataSection="explorers" id="explorers-section" className="site-section--logos site-section--alt">
          <div className="site-section__heading">
            <h2>{getMessage(messages, 'headings.explorers', 'Explorers')}</h2>
          </div>
          <LogoGrid items={data.explorers} columns={3} />
        </Section>

        <a href="#projects" id="projects" />
        <Section dataSection="projects" id="projects-section" className="site-section--logos site-section--alt">
          <div className="site-section__heading">
            <h2>{getMessage(messages, 'headings.projects', 'Projects')}</h2>
          </div>
          <LogoGrid items={data.projects} columns={4} />
        </Section>

        <a href="#exchanges" id="exchanges" />
        <Section dataSection="exchanges" id="exchanges-section" className="site-section--logos site-section--alt">
          <div className="site-section__heading">
            <h2>{getMessage(messages, 'headings.exchanges', 'Exchanges')}</h2>
          </div>
          <LogoGrid items={data.exchanges} columns={4} />
        </Section>

        <SiteFooter showTelegram />
      </div>
    </>
  );
}

export const homePage = createManifest<HomePageData>({
  key: 'home',
  slug: '',
  localized: true,
  title: ({ messages }) => getMessage(messages, 'title.index', 'Bitcoin Cash (BCH) - Peer-to-Peer Electronic Cash'),
  description: ({ messages }) =>
    getMessage(
      messages,
      'meta.index.description',
      'Bitcoin Cash (BCH) is peer-to-peer electronic cash for fast, low-fee payments and global commerce.',
    ),
  getData: () => buildHomeData(),
  render: HomePageView,
});

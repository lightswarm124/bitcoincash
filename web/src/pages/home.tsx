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
  'Bitcoin Cash is fast, affordable, and borderless electronic cash.',
  'With transaction fees under a penny and confirmations in seconds, it works the way money should.',
];

const defaultWhy: QuestionAnswer[] = [
  {
    question: 'Send money anywhere in the world, almost for free',
    answers: ['Bitcoin Cash is always on, so value can move 24/7 without asking permission.'],
  },
  {
    question: 'Be your own bank',
    answers: ['You keep control of your funds instead of depending on an account manager or gatekeeper.'],
  },
  {
    question: 'A scarce digital currency',
    answers: ['Bitcoin Cash has a fixed supply, making it a form of sound money.'],
  },
];

const defaultBenefits: QuestionAnswer[] = [
  {
    question: 'Ultra low fees',
    answers: ['Typical Bitcoin Cash transactions cost less than a penny.'],
  },
  {
    question: 'No chargebacks',
    answers: ['Transactions are final once confirmed, which simplifies merchant operations.'],
  },
];

const defaultFaq: QuestionAnswer[] = [];

const defaultHistory = [
  'Bitcoin Cash carries forward the original peer-to-peer electronic cash vision.',
  'The network split from Bitcoin on August 1, 2017 and has evolved since then.',
];

const defaultDevelopment = [
  'Multiple independent implementations keep the network resilient.',
  'Contributors coordinate through research, review, and translation projects.',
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
  const walletsLabel = getMessage(messages, 'sections.wallets', 'Wallets');
  const benefitsLabel = getMessage(messages, 'sections.benefits', 'Benefits');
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
  const sectionNavLabel = showBenefitsLink ? benefitsLabel : faqLabel;

  return (
    <>
      <HomeHeader locale={locale} messages={messages} languageLinks={languageLinks ?? []} />
      <HomeHero lead={lead} logoAlt={logoAlt} loadingLabel={loadingLabel} />

      <div className="main-container" id="home-section">
        <Section dataSection="about" id="about-section" className="site-section--tight">
          <div className="feature-grid-wrap">
            <FeatureGrid items={featureItems} />
          </div>
        </Section>

        <a href="#about" id="about" />
        <Section dataSection="about2" id="about2-section" className="site-section--text">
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

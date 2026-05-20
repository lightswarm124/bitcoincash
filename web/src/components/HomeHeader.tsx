import { useEffect, useMemo, useState } from 'react';
import { getMessage, getObjectArray } from '@/site/i18n';
import { getPagePath } from '@/site/routing';
import type { LanguageLink, LocaleConfig } from '@/site/types';

interface HomeHeaderProps {
  locale: LocaleConfig;
  messages: Record<string, unknown>;
  languageLinks: LanguageLink[];
}

const homeSections = [
  { key: 'about', messagePath: 'sections.about', href: '#about' },
  { key: 'wallets', messagePath: 'sections.wallets', href: '#wallets' },
  { key: 'benefits', messagePath: 'sections.benefits', href: '#why' },
  { key: 'nodes', messagePath: 'sections.nodes', href: '#nodes' },
] as const;

function chunk<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];

  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }

  return chunks;
}

export function HomeHeader({ locale, messages, languageLinks }: HomeHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  const localeLabel = getMessage(messages, 'language', 'Language');
  const communityLabel = getMessage(messages, 'sections.community', 'Community');
  const faqLabel = getMessage(messages, 'sections.faq', 'FAQ');
  const graphicsHref = getPagePath('graphics', locale);

  const sortedLanguageLinks = useMemo(
    () => [...languageLinks].sort((left, right) => left.label.localeCompare(right.label)),
    [languageLinks],
  );

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sections = ['about', 'wallets', 'why', 'nodes', 'services', 'explorers', 'projects', 'exchanges'] as const;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

        if (visible?.target instanceof HTMLElement) {
          const section = visible.target.dataset.section;

          if (section) {
            setActiveSection(section);
          }
        }
      },
      {
        rootMargin: '-35% 0px -55%',
        threshold: [0.1, 0.2, 0.35, 0.5, 0.75],
      },
    );

    for (const section of sections) {
      const element = document.querySelector<HTMLElement>(`[data-section="${section}"]`);

      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showBenefitsLink = getObjectArray(messages, 'content.why').length > 0 || Object.keys(messages).length === 0;
  const sectionNav = homeSections.map((item) => ({
    ...item,
    label:
      item.key === 'benefits' && !showBenefitsLink
        ? faqLabel
        : getMessage(messages, item.messagePath, item.messagePath.split('.').at(-1)?.replace(/^\w/, (char) => char.toUpperCase()) ?? item.key),
  }));
  const communityNav = [
    { key: 'exchanges', label: 'Exchanges', href: getPagePath('exchanges', locale) },
    { key: 'wallet-providers', label: 'Wallet Providers', href: getPagePath('wallet-providers', locale) },
    { key: 'builders', label: 'Builders', href: getPagePath('builders', locale) },
    { key: 'investors', label: 'Investors', href: getPagePath('investors', locale) },
    { key: 'services', label: getMessage(messages, 'sections.services', 'Services'), href: '#services' },
    { key: 'explorers', label: getMessage(messages, 'sections.explorers', 'Explorers'), href: '#explorers' },
    { key: 'projects', label: getMessage(messages, 'sections.projects', 'Projects'), href: '#projects' },
    { key: 'graphics', label: getMessage(messages, 'sections.graphics', 'Graphics'), href: graphicsHref },
  ];

  return (
    <header id="fh5co-header" className={['site-header', 'site-header--home', isSticky ? 'navbar-fixed-top fh5co-animated slideInDown' : ''].filter(Boolean).join(' ')}>
      <div className="container">
        <nav className="navbar navbar-default">
          <div className="navbar-header">
            <button
              id="expander"
              type="button"
              className={['js-fh5co-nav-toggle fh5co-nav-toggle', menuOpen ? 'active' : ''].filter(Boolean).join(' ')}
              aria-expanded={menuOpen}
              aria-controls="navbar"
              onClick={() => setMenuOpen((current) => !current)}
            >
              <i />
              <span className="sr-only">Toggle navigation</span>
            </button>
            <a className="navbar-brand" href={getPagePath('home', locale)}>
              <img loading="lazy" src="/img/bitcoin-cash-logo-horizontal-wt.svg" alt="Bitcoin Cash" className="lightit" />
              <img loading="lazy" src="/img/bitcoin-cash-logo-horizontal.svg" alt="Bitcoin Cash" className="darkit" />
            </a>
          </div>
          <div id="navbar" className={['navbar-collapse collapse', menuOpen ? 'in' : ''].filter(Boolean).join(' ')}>
            <ul className="nav navbar-nav navbar-right homepage">
              {sectionNav.map((item) => {
                const activeKey = item.key === 'benefits' && !showBenefitsLink ? 'faq' : item.key;

                return (
                  <li key={item.key} className={activeSection === activeKey ? 'active' : ''}>
                    <a href={item.href} data-nav-section={activeKey} className="inner-link">
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
              <li className={communityOpen ? 'dropdown open' : 'dropdown'}>
                <button
                  type="button"
                  className="dropdown__trigger"
                  aria-expanded={communityOpen}
                  onClick={() => setCommunityOpen((current) => !current)}
                >
                  {communityLabel}
                </button>
                <div className="dropdown__container">
                  <div className="container">
                    <div className="row">
                      <div className="dropdown__content col-md-3 col-sm-3">
                        <ul className="menu-vertical">
                          {communityNav.map((item) => (
                            <li key={item.key}>
                              <a href={item.href} data-nav-section={item.key} className="inner-link">
                                {item.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className={languageOpen ? 'dropdown open' : 'dropdown'}>
                <button type="button" className="dropdown__trigger" aria-expanded={languageOpen} onClick={() => setLanguageOpen((current) => !current)}>
                  {localeLabel}
                </button>
                <div className="dropdown__container">
                  <div className="container">
                    <div className="row">
                      <div className="dropdown__content lang-menu">
                        {chunk(sortedLanguageLinks, 8).map((group, groupIndex) => (
                          <ul key={groupIndex} className="menu-vertical">
                            {group.map((link) => (
                              <li key={link.hreflang}>
                                <a href={link.href} className="external" hrefLang={link.hreflang} aria-current={link.active ? 'page' : undefined}>
                                  {link.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

import { getPagePath } from '@/site/routing';
import type { LocaleConfig, PageKey } from '@/site/types';

interface PortalHeaderProps {
  locale: LocaleConfig;
  activePage: Exclude<PageKey, 'not-found'>;
}

const navItems: { key: Exclude<PageKey, 'not-found'>; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'exchanges', label: 'Exchanges' },
  { key: 'wallet-providers', label: 'Wallet Providers' },
  { key: 'builders', label: 'Builders' },
  { key: 'investors', label: 'Investors' },
  { key: 'graphics', label: 'Graphics' },
];

export function PortalHeader({ locale, activePage }: PortalHeaderProps) {
  return (
    <header id="fh5co-header" className="site-header site-header--portal navbar-fixed-top">
      <div className="container">
        <nav className="navbar navbar-default">
          <div className="navbar-header">
            <a className="navbar-brand" href={getPagePath('home', locale)}>
              <img loading="lazy" src="/img/bitcoin-cash-logo-horizontal.svg" alt="Bitcoin Cash" />
            </a>
          </div>
          <div className="navbar-collapse collapse">
            <ul className="nav navbar-nav navbar-right">
              {navItems.map((item) => (
                <li key={item.key} className={activePage === item.key ? 'active' : ''}>
                  <a href={getPagePath(item.key, locale)}>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

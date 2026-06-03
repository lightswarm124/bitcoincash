import { Ticker } from './Ticker';

interface HomeHeroProps {
  lead: string;
  logoAlt: string;
  loadingLabel: string;
  joinChatHref: string;
  joinChatLabel: string;
}

export function HomeHero({ lead, logoAlt, loadingLabel, joinChatHref, joinChatLabel }: HomeHeroProps) {
  return (
    <section id="fh5co-home" data-section="home" className="hero hero--home">
      <div className="hero__background" />
      <div className="hero__inner">
        <div className="hero-logo">
          <img loading="lazy" alt={logoAlt} src="/img/bitcoin-cash-logo-wt.svg" />
          <h1 className="hero__lead">{lead}</h1>
        </div>
        <div className="hero__actions">
          <a className="button button--primary" href={joinChatHref} target="_blank" rel="noopener noreferrer">
            {joinChatLabel}
          </a>
        </div>
        <div className="hero__ticker">
          <Ticker loadingLabel={loadingLabel} />
        </div>
      </div>
      <div className="hero__gap" />
    </section>
  );
}

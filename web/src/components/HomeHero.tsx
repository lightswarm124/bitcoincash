import { Ticker } from './Ticker';

interface HomeHeroProps {
  lead: string;
  logoAlt: string;
  loadingLabel: string;
}

export function HomeHero({ lead, logoAlt, loadingLabel }: HomeHeroProps) {
  return (
    <section id="fh5co-home" data-section="home" className="hero hero--home">
      <div className="hero__background" />
      <div className="hero__inner">
        <div className="hero-logo">
          <img loading="lazy" alt={logoAlt} src="/img/bitcoin-cash-logo-wt.svg" />
          <h1 className="hero__lead">{lead}</h1>
        </div>
        <div className="hero__ticker">
          <Ticker loadingLabel={loadingLabel} />
        </div>
      </div>
      <div className="hero__gap" />
    </section>
  );
}

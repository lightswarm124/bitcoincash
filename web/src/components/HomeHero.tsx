import { Ticker } from "./Ticker";

interface HomeHeroProps {
  eyebrow: string;
  lead: string;
  supportingCopy: string;
  loadingLabel: string;
  logoAlt: string;
  primaryActions: { label: string; href: string; primary?: boolean }[];
  proofPoints: { label: string; value: string }[];
}

export function HomeHero({
  eyebrow,
  lead,
  supportingCopy,
  loadingLabel,
  logoAlt,
  primaryActions,
  proofPoints,
}: HomeHeroProps) {
  return (
    <section id="fh5co-home" data-section="home" className="hero hero--home">
      <div className="hero__background" />
      <div className="hero__inner hero__inner--home">
        <div className="hero__content hero__content--home">
          <p className="hero__eyebrow">{eyebrow}</p>
          <div className="hero__copy">
            <h1 className="hero__lead hero__lead--home">{lead}</h1>
            <p className="hero__supporting-copy hero__supporting-copy--home">
              {supportingCopy}
            </p>
          </div>
          <div className="hero__actions" aria-label="Primary site actions">
            {primaryActions.map((action) => (
              <a
                key={action.href}
                className={["button", action.primary ? "button--primary" : "button--secondary"]
                  .filter(Boolean)
                  .join(" ")}
                href={action.href}
              >
                {action.label}
              </a>
            ))}
          </div>
          <div className="hero__ticker">
            <Ticker loadingLabel={loadingLabel} />
          </div>
        </div>
        <div className="hero__panel">
          <div className="hero__panel-brand">
            <img
              loading="lazy"
              alt={logoAlt}
              src="/img/bitcoin-cash-logo-wt.svg"
            />
            <p>
              Bitcoin Cash keeps payments low-cost, keeps custody in the user’s
              hands, and keeps the base layer useful for builders.
            </p>
          </div>
          <div className="hero__panel-grid">
            {proofPoints.map((item) => (
              <div key={item.label} className="hero__panel-stat">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

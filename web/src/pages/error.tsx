import { Section } from '@/components/Section';
import { SiteFooter } from '@/components/SiteFooter';

interface ErrorPageProps {
  title: string;
  description: string;
  primaryAction: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
}

export function ErrorPage({ title, description, primaryAction, secondaryAction }: ErrorPageProps) {
  return (
    <main className="error-page">
      <section className="hero hero--error">
        <div className="hero__inner hero__inner--text">
          <div className="text-wrap">
            <div className="text-inner">
              <h1>{title}</h1>
              <h2>{description}</h2>
              <p className="hero__actions">
                <a className="button button--primary" href={primaryAction.href}>
                  {primaryAction.label}
                </a>
                {secondaryAction ? (
                  <a className="button button--secondary" href={secondaryAction.href}>
                    {secondaryAction.label}
                  </a>
                ) : null}
              </p>
            </div>
          </div>
        </div>
      </section>
      <Section title="Useful starting points" description="Try one of these instead.">
        <div className="text-blocks">
          <p>Bitcoin Cash is still here, and the homepage is the fastest route back.</p>
        </div>
      </Section>
      <SiteFooter />
    </main>
  );
}

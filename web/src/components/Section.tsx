import type { ReactNode } from 'react';

interface SectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  id?: string;
  dataSection?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ eyebrow, title, description, id, dataSection, className = '', children }: SectionProps) {
  const hasHeading = Boolean(eyebrow || title || description);

  return (
    <section className={`site-section ${className}`.trim()} id={id} data-section={dataSection}>
      <div className="site-section__inner">
        {hasHeading ? (
          <div className="site-section__heading">
            {eyebrow ? <p className="site-eyebrow">{eyebrow}</p> : null}
            {title ? <h2>{title}</h2> : null}
            {description ? <p className="site-section__description">{description}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

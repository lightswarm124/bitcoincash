import type { EcosystemItem, EcosystemSection } from '@/site/types';
import { statusLabels } from '@/site/ecosystem';

interface EcosystemDirectoryProps {
  sections: EcosystemSection[];
}

function getInitials(name: string): string {
  const parts = name
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .slice(0, 2);

  if (parts.length === 0) {
    return 'BCH';
  }

  return parts.map((part) => part[0] ?? '').join('').toUpperCase();
}

function renderReferences(item: EcosystemItem) {
  if (!item.referenceUrls?.length) {
    return null;
  }

  return (
    <div className="ecosystem-card__references" aria-label={`${item.name} references`}>
      {item.referenceUrls.map((href, index) => (
        <a key={`${href}-${index}`} href={href} target="_blank" rel="noopener noreferrer">
          Reference
        </a>
      ))}
    </div>
  );
}

function EcosystemCard({ item }: { item: EcosystemItem }) {
  const primaryAction = item.href ? (
    <div className="ecosystem-card__actions">
      <a
        className="ecosystem-card__primary"
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open {item.name}
      </a>
    </div>
  ) : null;

  return (
    <article className={`ecosystem-card ecosystem-card--${item.status}`.trim()}>
      <div className="ecosystem-card__media">
        {item.image ? (
          <img loading="lazy" decoding="async" src={item.image} alt={item.name} />
        ) : (
          <span className="ecosystem-card__fallback" aria-hidden="true">
            {getInitials(item.name)}
          </span>
        )}
      </div>
      <div className="ecosystem-card__body">
        <div className="ecosystem-card__header">
          <h4>{item.name}</h4>
          <span className={`ecosystem-status ecosystem-status--${item.status}`.trim()}>
            {statusLabels[item.status]}
          </span>
        </div>
        <p>{item.description}</p>
        {item.tags?.length ? (
          <ul className="ecosystem-tags" aria-label={`${item.name} tags`}>
            {item.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
        {item.notes ? <p className="ecosystem-card__note">{item.notes}</p> : null}
        {primaryAction}
        {renderReferences(item)}
      </div>
    </article>
  );
}

export function EcosystemDirectory({ sections }: EcosystemDirectoryProps) {
  return (
    <div className="ecosystem-directory">
      {sections.map((section) => (
        <section
          key={section.id}
          id={`ecosystem-${section.id}`}
          data-section={`ecosystem-${section.id}`}
          className="ecosystem-category"
        >
          <div className="site-section__subhead ecosystem-category__heading">
            <h3>{section.title}</h3>
            <p>{section.description}</p>
          </div>
          <div className="ecosystem-grid">
            {section.items.map((item) => (
              <EcosystemCard key={item.name} item={item} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

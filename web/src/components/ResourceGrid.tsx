import type { BuilderResource } from '@/site/types';

interface ResourceGridProps {
  items: BuilderResource[];
}

export function ResourceGrid({ items }: ResourceGridProps) {
  return (
    <div className="resource-grid">
      {items.map((item) => (
        <a key={item.title} className="resource-card" href={item.href} target="_blank" rel="noopener noreferrer">
          <span className="resource-card__category">{item.category}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <div className="resource-card__meta">
            {item.status ? <span>{item.status}</span> : null}
            {item.openSource ? <span>open source</span> : null}
            {item.lastVerified ? <span>verified {item.lastVerified}</span> : null}
          </div>
          {item.notes ? <p className="resource-card__notes">{item.notes}</p> : null}
        </a>
      ))}
    </div>
  );
}

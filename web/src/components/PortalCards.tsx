import type { AudienceCard } from '@/site/types';

interface PortalCardsProps {
  items: AudienceCard[];
}

export function PortalCards({ items }: PortalCardsProps) {
  return (
    <div className="portal-card-grid">
      {items.map((item) => (
        <a key={item.title} className="portal-card" href={item.href}>
          <span className="portal-card__eyebrow">{item.eyebrow}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </a>
      ))}
    </div>
  );
}

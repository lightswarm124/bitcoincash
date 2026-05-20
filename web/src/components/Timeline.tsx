import type { TimelineItem } from '@/site/types';

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <article key={item.year} className="timeline__item">
          <div className="timeline__year">{item.year}</div>
          <div className="timeline__body">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

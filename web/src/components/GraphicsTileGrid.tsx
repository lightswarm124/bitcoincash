import type { GraphicsAssetTile } from "@/site/types";

interface GraphicsTileGridProps {
  items: GraphicsAssetTile[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export function GraphicsTileGrid({
  items,
  columns = 4,
  className = "",
}: GraphicsTileGridProps) {
  return (
    <div
      className={`graphics-tile-grid graphics-tile-grid--${columns} ${className}`.trim()}
    >
      {items.map((item) => (
        <article key={item.title} className="graphics-tile">
          <h3>{item.title}</h3>
          <img
            className="graphics-tile__preview"
            loading="lazy"
            decoding="async"
            src={item.image}
            alt={item.alt}
          />
          <div className="graphics-tile__downloads">
            {item.downloads.map((download) => (
              <a
                key={`${item.title}:${download.label}`}
                className="button button--secondary button--small"
                href={download.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {download.label}
              </a>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

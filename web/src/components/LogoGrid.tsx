import type { LogoLink } from "@/site/types";

interface LogoGridProps {
  items: LogoLink[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export function LogoGrid({
  items,
  columns = 4,
  className = "",
}: LogoGridProps) {
  return (
    <div className={`logo-grid logo-grid--${columns} ${className}`.trim()}>
      {items.map((item) => (
        <a
          key={item.title}
          className="logo-grid__item"
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.title}
        >
          <img
            loading="lazy"
            decoding="async"
            src={item.image}
            alt={item.alt ?? item.title}
          />
        </a>
      ))}
    </div>
  );
}

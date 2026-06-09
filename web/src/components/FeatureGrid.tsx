import type { FeatureItem } from "@/site/types";

interface FeatureGridProps {
  items: FeatureItem[];
  className?: string;
}

const featureIcons: Record<
  FeatureItem["icon"],
  { viewBox: string; path: string }
> = {
  bolt: {
    viewBox: "0 0 24 24",
    path: "M13 2L4 13h6l-1 9 10-13h-6l0-7z",
  },
  "thumbs-up": {
    viewBox: "0 0 24 24",
    path: "M2 10h4v10H2zM8 10l4-6 1 0c1 0 2 1 2 2v4h5c1 0 2 1 2 2l-1 5c0 1-1 2-2 2H8V10zM8 10v10",
  },
  "arrow-down": {
    viewBox: "0 0 24 24",
    path: "M12 2v12M7 9l5 5 5-5",
  },
  check: {
    viewBox: "0 0 24 24",
    path: "M4 12l5 5L20 6",
  },
  cubes: {
    viewBox: "0 0 24 24",
    path: "M12 2l7 4v8l-7 4-7-4V6l7-4zm0 8l7-4M12 10L5 6m7 4v8m-7-4l7 4m0-8l7 4",
  },
  lock: {
    viewBox: "0 0 24 24",
    path: "M7 11V8a5 5 0 0 1 10 0v3m-12 0h14v11H5zM12 15v3",
  },
};

export function FeatureGrid({ items, className = "" }: FeatureGridProps) {
  return (
    <div className={["feature-grid", className].filter(Boolean).join(" ")}>
      {items.map((item) => (
        <article key={item.title} className="feature-card">
          <svg
            className="feature-card__icon"
            viewBox={featureIcons[item.icon].viewBox}
            aria-hidden="true"
          >
            <path d={featureIcons[item.icon].path} />
          </svg>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}

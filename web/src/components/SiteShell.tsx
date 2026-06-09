import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { PageKey } from "@/site/types";

interface SiteShellProps {
  pageKey: Exclude<PageKey, "not-found">;
  children: ReactNode;
}

export function SiteShell({ pageKey, children }: SiteShellProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () =>
      setShowBackToTop(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`site-shell site-shell--${pageKey}`}>
      <a href="#start" id="start" aria-hidden="true" tabIndex={-1} />
      {children}
      <a
        className={["back-to-top inner-link", showBackToTop ? "active" : ""]
          .filter(Boolean)
          .join(" ")}
        href="#start"
        aria-label="Back to top"
      >
        <span aria-hidden="true">↑</span>
      </a>
    </div>
  );
}

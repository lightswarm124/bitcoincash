import { useEffect, useState } from "react";
import { getMessage } from "@/site/i18n";
import { getPagePath } from "@/site/routing";
import type { LanguageLink, LocaleConfig } from "@/site/types";

interface GraphicsHeaderProps {
  locale: LocaleConfig;
  messages: Record<string, unknown>;
  languageLinks: LanguageLink[];
}

export function GraphicsHeader({ locale, messages }: GraphicsHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const homeLabel = getMessage(messages, "graphics.sections.home", "Home");
  const logosLabel = getMessage(messages, "graphics.sections.logos", "Logos");
  const merchantLabel = getMessage(
    messages,
    "graphics.sections.merchant",
    "Merchant",
  );
  const identityLabel = getMessage(
    messages,
    "graphics.sections.identity",
    "Identity",
  );

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const sections = ["home", "logos", "merchant", "identity"] as const;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) => right.intersectionRatio - left.intersectionRatio,
          )[0];

        if (visible?.target instanceof HTMLElement) {
          const section = visible.target.dataset.section;

          if (section) {
            setActiveSection(section);
          }
        }
      },
      {
        rootMargin: "-35% 0px -55%",
        threshold: [0.1, 0.2, 0.35, 0.5, 0.75],
      },
    );

    for (const section of sections) {
      const element = document.querySelector<HTMLElement>(
        `[data-section="${section}"]`,
      );

      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { key: "home", label: homeLabel, href: getPagePath("home", locale) },
    { key: "logos", label: logosLabel, href: "#logos" },
    { key: "merchant", label: merchantLabel, href: "#merchant" },
    { key: "identity", label: identityLabel, href: "#identity" },
  ] as const;

  return (
    <header
      id="fh5co-header"
      className={[
        "site-header",
        "site-header--graphics",
        isSticky ? "navbar-fixed-top fh5co-animated slideInDown" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="container">
        <nav className="navbar navbar-default">
          <div className="navbar-header">
            <button
              type="button"
              className={[
                "js-fh5co-nav-toggle fh5co-nav-toggle",
                menuOpen ? "active" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-expanded={menuOpen}
              aria-controls="navbar"
              onClick={() => setMenuOpen((current) => !current)}
            >
              <i />
              <span className="sr-only">Toggle navigation</span>
            </button>
            <a className="navbar-brand" href={getPagePath("home", locale)}>
              <img
                loading="lazy"
                src="/img/bitcoin-cash-logo-horizontal.svg"
                alt="Bitcoin Cash"
                className="darkit"
              />
              <img
                loading="lazy"
                src="/img/bitcoin-cash-logo-horizontal-wt.svg"
                alt="Bitcoin Cash"
                className="lightit"
              />
            </a>
          </div>
          <div
            id="navbar"
            className={["navbar-collapse collapse", menuOpen ? "in" : ""]
              .filter(Boolean)
              .join(" ")}
          >
            <ul className="nav navbar-nav navbar-right">
              {navItems.map((item) => (
                <li
                  key={item.key}
                  className={activeSection === item.key ? "active" : ""}
                >
                  <a
                    href={item.href}
                    className={item.key === "home" ? "external" : ""}
                    data-nav-section={item.key}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

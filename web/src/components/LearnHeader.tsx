import { useEffect, useState } from "react";
import { getMessage } from "@/site/i18n";
import { getPagePath } from "@/site/routing";
import type { LanguageLink, LocaleConfig } from "@/site/types";

interface LearnHeaderProps {
  locale: LocaleConfig;
  messages: Record<string, unknown>;
  languageLinks: LanguageLink[];
}

export function LearnHeader({ locale, messages, languageLinks }: LearnHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const homeLabel = getMessage(messages, "sections.home", "Home");
  const startLabel = getMessage(messages, "sections.learn.start", "Start here");
  const conceptsLabel = getMessage(messages, "sections.learn.concepts", "Concepts");
  const upgradesLabel = getMessage(messages, "sections.learn.upgrades", "Upgrades");
  const pathsLabel = getMessage(messages, "sections.learn.paths", "Paths");
  const resourcesLabel = getMessage(messages, "sections.learn.resources", "Resources");
  const ecosystemLabel = getMessage(messages, "sections.ecosystem", "Ecosystem");
  const graphicsLabel = getMessage(messages, "sections.graphics", "Graphics");
  const communityLabel = getMessage(messages, "sections.community", "Community");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const sections = ["home", "start-here", "concepts", "upgrades", "paths", "resources", "faq"] as const;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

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
      const element = document.querySelector<HTMLElement>(`[data-section="${section}"]`);

      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { key: "home", label: homeLabel, href: getPagePath("home", locale) },
    { key: "start-here", label: startLabel, href: "#start-here" },
    { key: "concepts", label: conceptsLabel, href: "#concepts" },
    { key: "upgrades", label: upgradesLabel, href: "#upgrades" },
    { key: "paths", label: pathsLabel, href: "#paths" },
    { key: "resources", label: resourcesLabel, href: "#development" },
    { key: "ecosystem", label: ecosystemLabel, href: getPagePath("ecosystem", locale) },
    { key: "graphics", label: graphicsLabel, href: getPagePath("graphics", locale) },
    { key: "community", label: communityLabel, href: "https://t.me/bitcoincash" },
  ] as const;

  const orderedLanguageLinks = [...languageLinks]
    .filter((link) => link.hreflang.toLowerCase() !== "tl")
    .sort((left, right) => left.label.localeCompare(right.label, undefined, { sensitivity: "base" }));

  const localeLabel =
    orderedLanguageLinks.find((link) => link.active)?.label ??
    getMessage(messages, "language", "Language");

  return (
    <header
      id="fh5co-header"
      className={[
        "site-header",
        "site-header--learn",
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
                    className={item.key === "community" ? "external" : "inner-link"}
                    target={item.key === "community" ? "_blank" : undefined}
                    rel={item.key === "community" ? "noopener noreferrer" : undefined}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
              <li className={languageOpen ? "dropdown open" : "dropdown"}>
                <button
                  type="button"
                  className="dropdown__trigger"
                  onClick={() => setLanguageOpen((current) => !current)}
                  aria-expanded={languageOpen}
                >
                  {localeLabel}
                </button>
                <div className="dropdown__container">
                  <div className="container">
                    <div className="row">
                      <div className="dropdown__content lang-menu col-md-3 col-sm-3">
                        <ul className="menu-vertical">
                          {orderedLanguageLinks.map((link) => (
                            <li key={link.hreflang}>
                              <a
                                href={link.href}
                                hrefLang={link.hreflang}
                                className={link.active ? "active" : ""}
                              >
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

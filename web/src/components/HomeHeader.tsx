import { useEffect, useState } from "react";
import { getMessage } from "@/site/i18n";
import { getPagePath } from "@/site/routing";
import type { LanguageLink, LocaleConfig } from "@/site/types";

interface HomeHeaderProps {
  locale: LocaleConfig;
  messages: Record<string, unknown>;
  languageLinks: LanguageLink[];
}

export function HomeHeader({ locale, messages, languageLinks }: HomeHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const orderedLanguageLinks = [...languageLinks]
    .filter((link) => link.hreflang.toLowerCase() !== "tl")
    .sort((left, right) =>
      left.label.localeCompare(right.label, undefined, { sensitivity: "base" }),
    );
  const localeLabel =
    orderedLanguageLinks.find((link) => link.active)?.label ??
    getMessage(messages, "language", "Language");

  const navItems = [
    { key: "use-bch", label: "Use BCH", href: "#use-bch" },
    { key: "build", label: "Build", href: "#build" },
    { key: "ecosystem", label: "Ecosystem", href: getPagePath("ecosystem", locale) },
    { key: "learn", label: "Learn", href: getPagePath("learn", locale) },
    { key: "graphics", label: "Graphics", href: getPagePath("graphics", locale) },
    { key: "community", label: "Community", href: "https://t.me/bitcoincash" },
  ] as const;

  return (
    <header
      id="fh5co-header"
      className={[
        "site-header",
        "site-header--home",
        isSticky ? "navbar-fixed-top fh5co-animated slideInDown" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="container">
        <nav className="navbar navbar-default">
          <div className="navbar-header">
            <button
              id="expander"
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
                src="/img/bitcoin-cash-logo-horizontal-wt.svg"
                alt="Bitcoin Cash"
                className="lightit"
              />
              <img
                loading="lazy"
                src="/img/bitcoin-cash-logo-horizontal.svg"
                alt="Bitcoin Cash"
                className="darkit"
              />
            </a>
          </div>

          <div
            id="navbar"
            className={["navbar-collapse collapse", menuOpen ? "in" : ""]
              .filter(Boolean)
              .join(" ")}
          >
            <ul className="nav navbar-nav navbar-right homepage">
              {navItems.map((item) => (
                <li key={item.key}>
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
                  aria-expanded={languageOpen}
                  onClick={() => setLanguageOpen((current) => !current)}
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

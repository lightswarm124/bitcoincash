import { useEffect, useState } from "react";
import { getMessage } from "@/site/i18n";
import { getPagePath } from "@/site/routing";
import type { LanguageLink, LocaleConfig } from "@/site/types";

interface EcosystemHeaderProps {
  locale: LocaleConfig;
  messages: Record<string, unknown>;
  languageLinks: LanguageLink[];
}

export function EcosystemHeader({ locale, messages }: EcosystemHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const homeLabel = getMessage(messages, "sections.home", "Home");
  const walletsLabel = getMessage(messages, "sections.wallets", "Wallets");
  const buildLabel = getMessage(messages, "sections.build", "Build");
  const communityLabel = getMessage(
    messages,
    "sections.community",
    "Community",
  );
  const graphicsLabel = getMessage(messages, "sections.graphics", "Graphics");

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { key: "home", label: homeLabel, href: getPagePath("home", locale) },
    { key: "wallets", label: walletsLabel, href: "#ecosystem-wallets" },
    {
      key: "build",
      label: buildLabel,
      href: "#ecosystem-developer-tools",
    },
    {
      key: "community",
      label: communityLabel,
      href: "#ecosystem-community-media-education",
    },
    { key: "graphics", label: graphicsLabel, href: getPagePath("graphics", locale) },
  ] as const;

  return (
    <header
      id="fh5co-header"
      className={[
        "site-header",
        "site-header--ecosystem",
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
                <li key={item.key}>
                  <a href={item.href} className="inner-link">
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

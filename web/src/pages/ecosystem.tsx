import { useMemo, useState } from "react";
import { EcosystemDirectory } from "@/components/EcosystemDirectory";
import { EcosystemHeader } from "@/components/EcosystemHeader";
import { Section } from "@/components/Section";
import { SiteFooter } from "@/components/SiteFooter";
import { buildEcosystemData } from "@/site/content";
import { filterEcosystemSections, sortEcosystemItems, statusLabels } from "@/site/ecosystem";
import { getMessage } from "@/site/i18n";
import { createManifest } from "@/site/manifest";
import type { EcosystemPageData, EcosystemStatus, PageProps } from "@/site/types";

const statuses: Array<EcosystemStatus | "all"> = [
  "all",
  "featured",
  "active",
  "external-support",
  "renamed",
  "legacy",
  "needs-review",
  "unverified",
];

function EcosystemPageView({
  locale,
  data,
  messages,
  languageLinks,
}: PageProps<EcosystemPageData>) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<EcosystemStatus | "all">("all");

  const title = getMessage(
    messages,
    "title.ecosystem",
    "Explore the Bitcoin Cash Ecosystem",
  );
  const description = getMessage(
    messages,
    "meta.ecosystem.description",
    "Find wallets, exchanges, merchant tools, CashTokens apps, DeFi protocols, developer libraries, nodes, explorers, community resources, and legacy projects connected to Bitcoin Cash.",
  );

  const filteredSections = useMemo(
    () => filterEcosystemSections({ sections: data.ecosystem, query, status }),
    [data.ecosystem, query, status],
  );

  const previewCounts = useMemo(() => {
    const totals = data.ecosystem.reduce(
      (accumulator, section) => {
        for (const item of section.items) {
          accumulator[item.status] = (accumulator[item.status] ?? 0) + 1;
        }
        return accumulator;
      },
      {} as Record<EcosystemStatus, number>,
    );

    return totals;
  }, [data.ecosystem]);

  return (
    <>
      <EcosystemHeader
        locale={locale}
        messages={messages}
        languageLinks={languageLinks ?? []}
      />

      <section className="hero hero--ecosystem" data-section="home">
        <div className="hero__background hero__background--ecosystem" />
        <div className="hero__inner hero__inner--ecosystem">
          <div className="hero__content hero__content--ecosystem">
            <p className="hero__eyebrow">Bitcoin Cash ecosystem</p>
            <h1 className="hero__lead hero__lead--ecosystem">{title}</h1>
            <p className="hero__supporting-copy hero__supporting-copy--ecosystem">
              {description}
            </p>
            <p className="hero__disclaimer">
              Listings are informational and are not endorsements. Availability,
              jurisdiction, features, and BCH support may change over time.
            </p>
          </div>
          <div className="hero__panel">
            <div className="hero__panel-grid">
              <div>
                <strong>{previewCounts.featured ?? 0}</strong>
                <span>Featured</span>
              </div>
              <div>
                <strong>{previewCounts.active ?? 0}</strong>
                <span>Active</span>
              </div>
              <div>
                <strong>{(previewCounts["external-support"] ?? 0) + (previewCounts.renamed ?? 0)}</strong>
                <span>External support</span>
              </div>
              <div>
                <strong>{(previewCounts.legacy ?? 0) + (previewCounts["needs-review"] ?? 0) + (previewCounts.unverified ?? 0)}</strong>
                <span>Archive / review</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="main-container" id="ecosystem-section">
        <Section
          className="site-section--ecosystem-controls"
          title={getMessage(messages, "sections.ecosystem.filters", "Search and filter")}
          description={getMessage(
            messages,
            "sections.ecosystem.filters.description",
            "Filter by name, tags, category, or status to find the projects you need.",
          )}
        >
          <div className="ecosystem-controls">
            <label className="ecosystem-search">
              <span className="sr-only">Search the ecosystem directory</span>
              <input
                type="search"
                placeholder="Search projects, tags, or categories"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <div className="ecosystem-status-filters" role="tablist" aria-label="Filter by status">
              {statuses.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={item === status ? "active" : ""}
                  onClick={() => setStatus(item)}
                >
                  {item === "all" ? "All" : statusLabels[item]}
                </button>
              ))}
            </div>
          </div>
        </Section>

        <Section
          className="site-section--ecosystem-nav"
          title={getMessage(messages, "sections.ecosystem.categories", "Categories")}
          description={getMessage(
            messages,
            "sections.ecosystem.categories.description",
            "Jump directly to the category you need.",
          )}
        >
          <div className="ecosystem-category-nav">
            {data.ecosystem.map((section) => (
              <a key={section.id} href={`#ecosystem-${section.id}`}>
                {section.title}
              </a>
            ))}
          </div>
        </Section>

        <Section
          className="site-section--ecosystem-directory"
          title={getMessage(messages, "sections.ecosystem.directory", "Full ecosystem directory")}
          description={getMessage(
            messages,
            "sections.ecosystem.directory.description",
            "Current BCH-native projects are shown first, while legacy and unverified items remain preserved for reference.",
          )}
        >
          <EcosystemDirectory sections={filteredSections} />
        </Section>

        <SiteFooter />
      </div>
    </>
  );
}

export const ecosystemPage = createManifest<EcosystemPageData>({
  key: "ecosystem",
  slug: "ecosystem",
  localized: true,
  title: ({ messages }) =>
    getMessage(messages, "title.ecosystem", "Explore the Bitcoin Cash Ecosystem"),
  description: ({ messages }) =>
    getMessage(
      messages,
      "meta.ecosystem.description",
      "Find wallets, exchanges, merchant tools, CashTokens apps, DeFi protocols, developer libraries, nodes, explorers, community resources, and legacy projects connected to Bitcoin Cash.",
    ),
  getData: () => buildEcosystemData(),
  render: EcosystemPageView,
});

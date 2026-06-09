import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HtmlDocument } from "@/app/HtmlDocument";
import { getDefaultLocale } from "@/site/locales";
import { buildStructuredData, getOpenGraphImage } from "@/site/seo";

describe("SEO metadata", () => {
  it("renders canonical, alternate, robots, and structured data markup", () => {
    const locale = getDefaultLocale();
    const canonical = "https://bitcoincash.org/";
    const html = renderToStaticMarkup(
      <HtmlDocument
        locale={locale}
        pageKey="home"
        title="Bitcoin Cash (BCH) - Peer-to-Peer Electronic Cash"
        description="Bitcoin Cash (BCH) is peer-to-peer electronic cash for fast, low-fee payments and global commerce."
        canonical={canonical}
        xDefaultHref={canonical}
        siteOrigin="https://bitcoincash.org"
        alternateLinks={[
          { hreflang: "en", href: canonical, label: "English", active: true },
        ]}
        structuredData={buildStructuredData({
          locale,
          pageKey: "home",
          title: "Bitcoin Cash (BCH) - Peer-to-Peer Electronic Cash",
          description:
            "Bitcoin Cash (BCH) is peer-to-peer electronic cash for fast, low-fee payments and global commerce.",
          canonical,
          siteOrigin: "https://bitcoincash.org",
        })}
        styles={[]}
        scripts={[]}
      >
        <main>SEO</main>
      </HtmlDocument>,
    );

    expect(html).toContain(
      'meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"',
    );
    expect(html).toContain(
      'meta property="og:site_name" content="Bitcoin Cash"',
    );
    expect(html).toContain('meta property="og:locale" content="en_US"');
    expect(html).toContain(
      'link rel="alternate" hrefLang="x-default" href="https://bitcoincash.org/"',
    );
    expect(html).toContain(getOpenGraphImage("https://bitcoincash.org"));
    expect(html).toContain('type="application/ld+json"');
    expect(html).toContain('"@type":"Organization"');
    expect(html).toContain('"@type":"WebSite"');
  });
});

import type { ReactNode } from "react";
import type { LanguageLink, LocaleConfig } from "@/site/types";
import {
  getOpenGraphImage,
  getOpenGraphImageAlt,
  getOpenGraphLocale,
  siteName,
} from "@/site/seo";

interface HtmlDocumentProps {
  locale: LocaleConfig;
  pageKey: "home" | "learn" | "ecosystem" | "graphics";
  title: string;
  description: string;
  canonical: string;
  alternateLinks: LanguageLink[];
  xDefaultHref?: string;
  siteOrigin: string;
  structuredData?: Record<string, unknown>[];
  robots?: string;
  styles: string[];
  scripts: string[];
  bootstrapJson?: string;
  children: ReactNode;
}

export function HtmlDocument({
  locale,
  pageKey,
  title,
  description,
  canonical,
  alternateLinks,
  xDefaultHref,
  siteOrigin,
  structuredData = [],
  robots = "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
  styles,
  scripts,
  bootstrapJson,
  children,
}: HtmlDocumentProps) {
  const openGraphImage = getOpenGraphImage(siteOrigin);

  return (
    <html
      lang={(locale.hreflang.split("-")[0] ?? locale.hreflang).toLowerCase()}
      dir={locale.dir}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f7931a" />
        <meta name="application-name" content={siteName} />
        <meta name="apple-mobile-web-app-title" content={siteName} />
        <meta name="robots" content={robots} />
        <meta name="googlebot" content={robots} />
        <meta name="description" content={description} />
        <meta name="thumbnail" content={openGraphImage} />
        <link rel="canonical" href={canonical} />
        {alternateLinks.map((link) => (
          <link
            key={link.hreflang}
            rel="alternate"
            hrefLang={link.hreflang}
            href={link.href}
          />
        ))}
        {xDefaultHref ? (
          <link rel="alternate" hrefLang="x-default" href={xDefaultHref} />
        ) : null}
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="preload"
          href="/img/bitcoin-cash-logo-horizontal.svg"
          as="image"
        />
        {styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <title>{title}</title>
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:locale" content={getOpenGraphLocale(locale)} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={openGraphImage} />
        <meta property="og:image:secure_url" content={openGraphImage} />
        <meta property="og:image:alt" content={getOpenGraphImageAlt()} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={openGraphImage} />
        <meta name="twitter:image:alt" content={getOpenGraphImageAlt()} />
        {structuredData.map((value, index) => (
          <script
            key={`${pageKey}:${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(value).replace(/</g, "\\u003c"),
            }}
          />
        ))}
        {bootstrapJson ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.__BCH_SITE_STATE__ = ${bootstrapJson};`,
            }}
          />
        ) : null}
      </head>
      <body>
        <div id="root">{children}</div>
        {scripts.map((src) => (
          <script key={src} type="module" src={src} />
        ))}
      </body>
    </html>
  );
}

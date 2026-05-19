import type { ReactNode } from 'react';
import type { LanguageLink, LocaleConfig } from '@/site/types';

interface HtmlDocumentProps {
  locale: LocaleConfig;
  title: string;
  description: string;
  canonical: string;
  alternateLinks: LanguageLink[];
  styles: string[];
  scripts: string[];
  bootstrapJson?: string;
  children: ReactNode;
}

export function HtmlDocument({
  locale,
  title,
  description,
  canonical,
  alternateLinks,
  styles,
  scripts,
  bootstrapJson,
  children,
}: HtmlDocumentProps) {
  return (
    <html lang={(locale.hreflang.split('-')[0] ?? locale.hreflang).toLowerCase()} dir={locale.dir}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f7931a" />
        <meta name="description" content={description} />
        <meta name="thumbnail" content="/img/bitcoincash-twitter.webp" />
        <link rel="canonical" href={canonical} />
        {alternateLinks.map((link) => (
          <link key={link.hreflang} rel="alternate" hrefLang={link.hreflang} href={link.href} />
        ))}
        <link rel="icon" href="/favicon.ico" />
        <link rel="preload" href="/img/bitcoin-cash-logo-horizontal.svg" as="image" />
        {styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <title>{title}</title>
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="/img/bitcoincash-twitter.webp" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="/img/bitcoincash-twitter.webp" />
        {bootstrapJson ? <script dangerouslySetInnerHTML={{ __html: `window.__BCH_SITE_STATE__ = ${bootstrapJson};` }} /> : null}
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

import {
  access,
  mkdir,
  readFile,
  writeFile,
  copyFile,
  cp,
} from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { App } from "@/app/App";
import { HtmlDocument } from "@/app/HtmlDocument";
import { sitePageOrder, sitePages } from "@/site/pages";
import { siteLocales, getDefaultLocale } from "@/site/locales";
import { loadTranslationMessages } from "@/site/i18n.server";
import {
  buildCanonicalHref,
  buildLanguageLinksWithLabels,
  buildPageOutputs,
  getPagePath,
} from "@/site/routing";
import { buildRuntimeState } from "@/site/runtime";
import { buildStructuredData } from "@/site/seo";
import { getLocaleLabel, getPageDescription, getPageTitle } from "@/site/seo";
import { ErrorPage } from "@/pages/error";
import type { LocaleConfig, PageKey } from "@/site/types";
import type { PageDefinition } from "@/site/types";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const webRoot = resolve(scriptDir, "..");
const repoRoot = resolve(webRoot, "..");
const outDir = resolve(webRoot, "html");
const sourceAssetRoot = resolve(repoRoot, "html");
const siteOrigin = process.env.SITE_ORIGIN ?? "https://bitcoincash.org";

type PageRouteKey = Exclude<PageKey, "not-found">;
type ManifestEntry = { file: string; css?: string[] };

async function loadManifest(): Promise<{
  styles: string[];
  scripts: string[];
}> {
  const manifestPaths = [
    resolve(outDir, ".vite/manifest.json"),
    resolve(outDir, "manifest.json"),
  ];
  const manifestPath = await findExistingPath(manifestPaths);

  if (!manifestPath) {
    throw new Error(
      `Could not find Vite manifest in ${manifestPaths.join(", ")}`,
    );
  }

  const rawManifest = await readFile(manifestPath, "utf8");
  const manifest = JSON.parse(rawManifest) as Record<string, ManifestEntry>;
  const entry =
    manifest["src/entry-client.tsx"] ??
    Object.values(manifest).find((item) => item.file.endsWith(".js"));

  if (!entry) {
    throw new Error("Could not locate entry-client bundle in Vite manifest.");
  }

  const styles = new Set<string>();
  for (const cssFile of entry.css ?? []) {
    styles.add(`/${cssFile}`);
  }

  return {
    styles: [...styles],
    scripts: [`/${entry.file}`],
  };
}

async function findExistingPath(paths: string[]): Promise<string | undefined> {
  for (const candidate of paths) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // continue
    }
  }

  return undefined;
}

async function loadLocaleMessages(): Promise<
  Map<
    string,
    { locale: LocaleConfig; messages: Record<string, unknown>; label: string }
  >
> {
  const entries = await Promise.all(
    siteLocales.map(async (locale) => {
      const messagePath = resolve(repoRoot, locale.translationFile);
      const messages = await loadTranslationMessages(messagePath);

      return {
        locale,
        messages,
        label: getLocaleLabel(locale, messages),
      };
    }),
  );

  return new Map(entries.map((entry) => [entry.locale.path, entry]));
}

async function copyStaticAssets() {
  await mkdir(outDir, { recursive: true });
  await cp(resolve(sourceAssetRoot, "img"), resolve(outDir, "img"), {
    recursive: true,
  });
  await cp(resolve(sourceAssetRoot, "fonts"), resolve(outDir, "fonts"), {
    recursive: true,
  });

  for (const fileName of ["bitcoin.pdf", "favicon.ico", "robots.txt"]) {
    await copyFile(
      resolve(sourceAssetRoot, fileName),
      resolve(outDir, fileName),
    );
  }
}

function serializeState(state: unknown): string {
  return JSON.stringify(state).replace(/</g, "\\u003c");
}

async function writePage(relativePath: string, html: string) {
  const outputPath = resolve(outDir, relativePath);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, "utf8");
}

async function renderPage(params: {
  pageKey: PageRouteKey;
  locale: LocaleConfig;
  messages: Record<string, unknown>;
  assetBundle: { styles: string[]; scripts: string[] };
  localeLabel: (candidate: LocaleConfig) => string;
}) {
  const page = sitePages[params.pageKey] as PageDefinition<any>;
  const fallbackTitle = page.title({
    locale: params.locale,
    messages: params.messages,
  });
  const fallbackDescription = page.description({
    locale: params.locale,
    messages: params.messages,
  });
  const title = getPageTitle(params.pageKey, fallbackTitle, params.messages);
  const description = getPageDescription(
    params.pageKey,
    fallbackDescription,
    params.messages,
  );
  const canonical = buildCanonicalHref(
    siteOrigin,
    params.pageKey,
    params.locale,
  );
  const data = page.getData({
    locale: params.locale,
    messages: params.messages,
  });
  const languageLinks = buildLanguageLinksWithLabels(
    params.pageKey,
    params.locale,
    params.localeLabel,
  );
  const runtimeState = buildRuntimeState({
    locale: params.locale,
    pageKey: params.pageKey,
    title,
    description,
    canonical,
    data,
    messages: params.messages,
    languageLinks,
  });
  const structuredData = buildStructuredData({
    locale: params.locale,
    pageKey: params.pageKey,
    title,
    description,
    canonical,
    siteOrigin,
  });

  return renderToStaticMarkup(
    <HtmlDocument
      locale={params.locale}
      pageKey={params.pageKey}
      title={title}
      description={description}
      canonical={canonical}
      alternateLinks={languageLinks}
      xDefaultHref={buildCanonicalHref(
        siteOrigin,
        params.pageKey,
        getDefaultLocale(),
      )}
      siteOrigin={siteOrigin}
      structuredData={structuredData}
      styles={params.assetBundle.styles}
      scripts={params.assetBundle.scripts}
      bootstrapJson={serializeState(runtimeState)}
    >
      <App state={runtimeState} />
    </HtmlDocument>,
  );
}

function buildSitemapEntries(): {
  url: string;
  priority: string;
  changefreq: "weekly" | "monthly";
}[] {
  const entries: {
    url: string;
    priority: string;
    changefreq: "weekly" | "monthly";
  }[] = [];

  for (const pageKey of sitePageOrder) {
    const canonicalPriority = pageKey === "home" ? "1.00" : "0.80";
    const localizedPriority = pageKey === "home" ? "0.80" : "0.64";

    for (const locale of siteLocales) {
      entries.push({
        url: buildCanonicalHref(siteOrigin, pageKey, locale),
        priority: locale.path === "en" ? canonicalPriority : localizedPriority,
        changefreq: pageKey === "home" ? "weekly" : "monthly",
      });

      if (locale.path === "en") {
        entries.push({
          url: buildCanonicalHref(siteOrigin, pageKey, locale, true),
          priority: localizedPriority,
          changefreq: pageKey === "home" ? "weekly" : "monthly",
        });
      }
    }
  }

  entries.push({
    url: new URL("/bitcoin.pdf", siteOrigin).toString(),
    priority: "0.64",
    changefreq: "monthly",
  });

  return [...new Map(entries.map((entry) => [entry.url, entry])).values()];
}

async function writeSitemap() {
  const entries = buildSitemapEntries();
  const now = new Date().toISOString();
  const urls = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${entry.url}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
    )
    .join("\n");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  await writeFile(resolve(outDir, "sitemap.xml"), sitemap, "utf8");
}

async function writeErrorPages(
  assetBundle: { styles: string[]; scripts: string[] },
  localeLabelMap: Map<
    string,
    { locale: LocaleConfig; messages: Record<string, unknown>; label: string }
  >,
) {
  const locale = getDefaultLocale();
  const languageLinks = buildLanguageLinksWithLabels(
    "home",
    locale,
    (candidate) =>
      localeLabelMap.get(candidate.path)?.label ?? candidate.path.toUpperCase(),
  );

  const notFoundHtml = renderToStaticMarkup(
    <HtmlDocument
      locale={locale}
      pageKey="home"
      title="Page not found"
      description="The page you requested does not exist."
      canonical={new URL("/404.html", siteOrigin).toString()}
      alternateLinks={languageLinks}
      xDefaultHref={buildCanonicalHref(siteOrigin, "home", getDefaultLocale())}
      siteOrigin={siteOrigin}
      robots="noindex,follow"
      styles={assetBundle.styles}
      scripts={[]}
    >
      <ErrorPage
        title="Page not found"
        description="The page you requested does not exist."
        primaryAction={{
          label: "Return home",
          href: getPagePath("home", locale),
        }}
        secondaryAction={{
          label: "View graphics",
          href: getPagePath("graphics", locale),
        }}
      />
    </HtmlDocument>,
  );

  const serverErrorHtml = renderToStaticMarkup(
    <HtmlDocument
      locale={locale}
      pageKey="home"
      title="Temporary server problem"
      description="BitcoinCash.org is temporarily unavailable."
      canonical={new URL("/50x.html", siteOrigin).toString()}
      alternateLinks={languageLinks}
      xDefaultHref={buildCanonicalHref(siteOrigin, "home", getDefaultLocale())}
      siteOrigin={siteOrigin}
      robots="noindex,follow"
      styles={assetBundle.styles}
      scripts={[]}
    >
      <ErrorPage
        title="Temporary server problem"
        description="BitcoinCash.org is temporarily unavailable."
        primaryAction={{
          label: "Return home",
          href: getPagePath("home", locale),
        }}
        secondaryAction={{
          label: "Try graphics",
          href: getPagePath("graphics", locale),
        }}
      />
    </HtmlDocument>,
  );

  await writePage("404.html", notFoundHtml);
  await writePage("50x.html", serverErrorHtml);
}

async function main() {
  const assetBundle = await loadManifest();
  const localeMap = await loadLocaleMessages();

  await copyStaticAssets();

  for (const pageKey of sitePageOrder) {
    for (const locale of siteLocales) {
      const localeEntry = localeMap.get(locale.path);

      if (!localeEntry) {
        throw new Error(
          `Missing translation messages for locale ${locale.path}`,
        );
      }

      const html = await renderPage({
        pageKey,
        locale,
        messages: localeEntry.messages,
        assetBundle,
        localeLabel: (candidate) =>
          localeMap.get(candidate.path)?.label ?? candidate.path.toUpperCase(),
      });

      for (const outputPath of buildPageOutputs(pageKey, locale)) {
        await writePage(outputPath, html);
      }
    }
  }

  await writeSitemap();
  await writeErrorPages(assetBundle, localeMap);
}

await main();

import { describe, expect, it } from "vitest";
import { getDefaultLocale, siteLocales } from "@/site/locales";
import {
  buildLanguageLinksWithLabels,
  buildPageOutputs,
  getPageFilePath,
  getPagePath,
  localizeHref,
} from "@/site/routing";
import { sitePages } from "@/site/pages";

describe("routing helpers", () => {
  it("builds canonical and localized paths for the rewritten pages", () => {
    const en = getDefaultLocale();
    const fr = siteLocales.find((locale) => locale.path === "fr");

    expect(fr).toBeDefined();
    expect(getPagePath("home", en)).toBe("/");
    expect(getPagePath("learn", en)).toBe("/learn/");
    expect(getPagePath("graphics", en)).toBe("/graphics/");
    expect(getPagePath("ecosystem", en)).toBe("/ecosystem/");
    expect(getPagePath("learn", en, true)).toBe("/en/learn/");
    expect(getPagePath("graphics", en, true)).toBe("/en/graphics/");
    expect(getPagePath("learn", fr!)).toBe("/fr/learn/");
    expect(getPagePath("ecosystem", fr!)).toBe("/fr/ecosystem/");
    expect(getPagePath("graphics", fr!)).toBe("/fr/graphics/");
    expect(getPageFilePath("learn", fr!)).toBe("fr/learn/index.html");
    expect(getPageFilePath("ecosystem", fr!)).toBe("fr/ecosystem/index.html");
    expect(getPageFilePath("graphics", fr!)).toBe("fr/graphics/index.html");
    expect(buildPageOutputs("home", en)).toEqual([
      "index.html",
      "en/index.html",
    ]);
    expect(buildPageOutputs("learn", en)).toEqual([
      "learn/index.html",
      "en/learn/index.html",
    ]);
    expect(buildPageOutputs("ecosystem", en)).toEqual([
      "ecosystem/index.html",
      "en/ecosystem/index.html",
    ]);
    expect(buildPageOutputs("graphics", en)).toEqual([
      "graphics/index.html",
      "en/graphics/index.html",
    ]);
  });

  it("localizes only in-app routes", () => {
    const fr = siteLocales.find((locale) => locale.path === "fr");

    expect(fr).toBeDefined();
    expect(localizeHref("/learn/", fr!)).toBe("/fr/learn/");
    expect(localizeHref("/graphics/", fr!)).toBe("/fr/graphics/");
    expect(
      localizeHref("/img/green/bitcoin-cash-logo-horizontal.svg", fr!),
    ).toBe("/img/green/bitcoin-cash-logo-horizontal.svg");
  });

  it("builds language links from locale metadata", () => {
    const en = getDefaultLocale();
    const links = buildLanguageLinksWithLabels(
      "graphics",
      en,
      (locale) => locale.path,
    );

    expect(links[0]?.href).toBe("/graphics/");
    expect(links[0]?.active).toBe(true);
    expect(links.some((link) => link.href === "/fr/graphics/")).toBe(true);
  });
});

describe("site registry", () => {
  it("includes the expected rewritten pages", () => {
    expect(Object.keys(sitePages)).toEqual(["home", "learn", "ecosystem", "graphics"]);
  });
});

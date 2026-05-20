import { describe, expect, it } from 'vitest';
import { getDefaultLocale, siteLocales } from '@/site/locales';
import { buildLanguageLinksWithLabels, buildPageOutputs, getPageFilePath, getPagePath, localizeHref } from '@/site/routing';
import { sitePages } from '@/site/pages';

describe('routing helpers', () => {
  it('builds canonical and localized paths for the rewritten pages', () => {
    const en = getDefaultLocale();
    const fr = siteLocales.find((locale) => locale.path === 'fr');

    expect(fr).toBeDefined();
    expect(getPagePath('home', en)).toBe('/');
    expect(getPagePath('graphics', en)).toBe('/graphics/');
    expect(getPagePath('graphics', en, true)).toBe('/en/graphics/');
    expect(getPagePath('graphics', fr!)).toBe('/fr/graphics/');
    expect(getPagePath('exchanges', en)).toBe('/exchanges/');
    expect(getPagePath('wallet-providers', en)).toBe('/wallet-providers/');
    expect(getPagePath('builders', en)).toBe('/builders/');
    expect(getPagePath('investors', en)).toBe('/investors/');
    expect(getPageFilePath('graphics', fr!)).toBe('fr/graphics/index.html');
    expect(buildPageOutputs('home', en)).toEqual(['index.html', 'en/index.html']);
    expect(buildPageOutputs('graphics', en)).toEqual(['graphics/index.html', 'en/graphics/index.html']);
    expect(buildPageOutputs('builders', en)).toEqual(['builders/index.html', 'en/builders/index.html']);
  });

  it('localizes only in-app routes', () => {
    const fr = siteLocales.find((locale) => locale.path === 'fr');

    expect(fr).toBeDefined();
    expect(localizeHref('/graphics/', fr!)).toBe('/fr/graphics/');
    expect(localizeHref('/builders/', fr!)).toBe('/fr/builders/');
    expect(localizeHref('/investors/', fr!)).toBe('/fr/investors/');
    expect(localizeHref('/img/green/bitcoin-cash-logo-horizontal.svg', fr!)).toBe('/img/green/bitcoin-cash-logo-horizontal.svg');
  });

  it('builds language links from locale metadata', () => {
    const en = getDefaultLocale();
    const links = buildLanguageLinksWithLabels('graphics', en, (locale) => locale.path);

    expect(links[0]?.href).toBe('/graphics/');
    expect(links[0]?.active).toBe(true);
    expect(links.some((link) => link.href === '/fr/graphics/')).toBe(true);
  });
});

describe('site registry', () => {
  it('includes the expected rewritten pages', () => {
    expect(Object.keys(sitePages)).toEqual(['home', 'graphics', 'exchanges', 'wallet-providers', 'builders', 'investors']);
  });
});

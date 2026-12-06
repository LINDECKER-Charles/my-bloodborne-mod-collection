import { DEFAULT_LOCALE, LOCALES, type Locale, type Localized } from '../i18n/locales';

/**
 * Internal links: every path goes through the base the site is served under
 * (`/my-bloodborne-mod-collection/` on GitHub Pages, `/` on a custom domain), then through the
 * language prefix (none for the default language).
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function withBase(path = ''): string {
  const relative = path.replace(/^\/+/, '');
  return `${BASE}/${relative}`;
}

export function localePath(locale: Locale, path = ''): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : `${locale}/`;
  return withBase(`${prefix}${path.replace(/^\/+/, '')}`);
}

export const homePath = (locale: Locale, anchor?: string): string =>
  localePath(locale, anchor ? `#${anchor}` : '');

/** A mod's page does not depend on its category: moving a mod never breaks its URL. */
export const modPath = (locale: Locale, id: string): string => localePath(locale, `mods/${id}/`);

export const categoryPath = (locale: Locale, id: string): string =>
  localePath(locale, `categories/${id}/`);

/** The same page in every language: the language switch and the hreflang links. */
export type Alternates = Localized;

export const alternates = (pathIn: (locale: Locale) => string): Alternates =>
  Object.fromEntries(LOCALES.map((locale) => [locale, pathIn(locale)])) as Alternates;

/** Absolute URL, for canonical links, Open Graph and structured data. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  if (!site) throw new Error('`site` must be set in astro.config.mjs to build absolute URLs.');
  return new URL(path, site).href;
}

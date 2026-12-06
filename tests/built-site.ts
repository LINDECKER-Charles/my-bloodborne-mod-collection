import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

/**
 * The pages of the last build, read from its sitemap: every page a crawler sees, in every
 * language, plus the 404 page. Adding a mod adds its pages to the tests with nothing to edit.
 */
export interface BuiltSite {
  /** The path the site is served under, with its trailing slash: `/my-bloodborne-mod-collection/`. */
  readonly base: string;
  /** Absolute paths, base included. */
  readonly pages: readonly string[];
}

const DIST = path.resolve('dist');

const locations = (xml: string): string[] =>
  [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, loc]) => new URL(loc!).pathname);

export function readBuiltSite(): BuiltSite {
  const index = path.join(DIST, 'sitemap-index.xml');
  if (!existsSync(index)) {
    throw new Error('dist/sitemap-index.xml is missing: run `npm run build` before the tests.');
  }
  const sitemaps = locations(readFileSync(index, 'utf8'));
  const [first] = sitemaps;
  if (!first) throw new Error('dist/sitemap-index.xml lists no sitemap.');
  const base = first.replace(/[^/]*$/, '');
  const pages = sitemaps.flatMap((sitemap) =>
    locations(readFileSync(path.join(DIST, sitemap.slice(base.length)), 'utf8')),
  );
  return { base, pages: [...pages, `${base}404.html`] };
}

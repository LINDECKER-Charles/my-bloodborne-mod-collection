/**
 * Internal links: every path goes through the base the site is served under
 * (`/my-bloodborne-mod-collection/` on GitHub Pages, `/` on a custom domain).
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function withBase(path = ''): string {
  const relative = path.replace(/^\/+/, '');
  return `${BASE}/${relative}`;
}

export const homePath = (anchor?: string): string => withBase(anchor ? `#${anchor}` : '');

export const modPath = (slug: string): string => withBase(`mods/${slug}/`);

/** Absolute URL, for canonical links, Open Graph and structured data. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  if (!site) throw new Error('`site` must be set in astro.config.mjs to build absolute URLs.');
  return new URL(path, site).href;
}

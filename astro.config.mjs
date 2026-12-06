// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { DEFAULT_LOCALE, LOCALES } from './src/i18n/locales.ts';

// GitHub Pages serves the project site under /<repository>/ until a custom domain is set.
// The deploy workflow passes the origin and base path that Pages reports, so moving to a
// custom domain needs no change here; locally the defaults reproduce the project site.
const site = process.env.SITE_URL || 'https://lindecker-charles.github.io';
const base = process.env.BASE_PATH ?? '/my-bloodborne-mod-collection';

export default defineConfig({
  site,
  base: base || '/',
  output: 'static',
  // Pages serves /mods/x/index.html at /mods/x/ and redirects /mods/x to it:
  // canonical URLs end with a slash so that no link goes through that redirect.
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  integrations: [
    // Each URL lists its translations: same path under each language's prefix.
    sitemap({
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(LOCALES.map((locale) => [locale, locale])),
      },
    }),
  ],
  vite: {
    build: {
      // Fonts and ornaments stay files: a data: URL would bypass the browser cache.
      assetsInlineLimit: 0,
    },
  },
});

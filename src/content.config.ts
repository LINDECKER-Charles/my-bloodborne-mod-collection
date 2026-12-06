import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_IDS } from './data/categories';
import { LOCALES } from './i18n/locales';

/**
 * One folder per mod, named after its id — the last segment of its URL:
 *
 *   src/content/mods/<id>/mod.yaml    what every language shares: links, images, compatibility
 *   src/content/mods/<id>/<locale>.md its text in that language, one file per locale
 *   src/content/mods/<id>/*.webp      its pictures, referenced as ./<file> from both
 */
const MODS_DIR = './src/content/mods';
const NEXUS_PREFIX = 'https://www.nexusmods.com/bloodborne/mods/';
const GITHUB_PREFIX = 'https://github.com/LINDECKER-Charles/';

const folderOf = (entry: string): string => entry.slice(0, entry.indexOf('/'));

/**
 * Where a mod runs, and what its README says about it: `confirmed` in game, explicitly
 * `untested` in game, or `supported` — a target the mod is built for, with no claim either way.
 */
const target = z.object({
  name: z.enum(['bbport', 'shadPS4']),
  status: z.enum(['confirmed', 'supported', 'untested']),
});

const mods = defineCollection({
  loader: glob({
    base: MODS_DIR,
    pattern: '*/mod.yaml',
    generateId: ({ entry }) => folderOf(entry),
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      category: z.enum(CATEGORY_IDS),
      /** Position in every list of the site, the most installed first. */
      order: z.number().int().positive(),
      icon: image(),
      banner: image(),
      cover: image(),
      /** The plate of the install section: the ways to install it. */
      install: image(),
      nexus: z.string().startsWith(NEXUS_PREFIX),
      github: z.string().startsWith(GITHUB_PREFIX),
      /** True when the Modding page of Bloodborne Legendary Run installs and updates it. */
      companion: z.boolean(),
      patch: z.string(),
      targets: z.array(target).min(1),
    }),
});

/**
 * A mod's words in one language; the Markdown body is the "How it works" section. The limits
 * keep every page as short as the others, however many mods the collection grows to.
 */
const modTexts = defineCollection({
  loader: glob({
    base: MODS_DIR,
    pattern: `*/{${LOCALES.join(',')}}.md`,
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    /** The one-line promise. */
    tagline: z.string().max(80),
    summary: z.string().max(200),
    /** Meta description of the mod's page: what a search result shows. */
    description: z.string().min(70).max(160),
    iconAlt: z.string(),
    bannerAlt: z.string(),
    coverAlt: z.string(),
    installAlt: z.string(),
    facts: z
      .array(z.object({ label: z.string(), text: z.string().max(120) }))
      .max(3)
      .default([]),
  }),
});

export const collections = { mods, modTexts };

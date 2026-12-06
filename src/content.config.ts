import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const NEXUS_PREFIX = 'https://www.nexusmods.com/bloodborne/mods/';
const GITHUB_PREFIX = 'https://github.com/LINDECKER-Charles/';

/**
 * Where a mod runs, and what its README says about it: `confirmed` in game, explicitly
 * `untested` in game, or `supported` — a target the mod is built for, with no claim either way.
 */
const target = z.object({
  name: z.enum(['bbport', 'shadPS4']),
  status: z.enum(['confirmed', 'supported', 'untested']),
});

const mods = defineCollection({
  loader: glob({ base: './src/content/mods', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Position in every list of the site, the most installed first. */
      order: z.number().int().positive(),
      /** The one-line promise, shown in bold under the summary. */
      tagline: z.string(),
      summary: z.string(),
      /** Meta description of the mod's page: what a search result shows. */
      description: z.string().min(70).max(160),
      banner: image(),
      bannerAlt: z.string(),
      cover: image(),
      coverAlt: z.string(),
      icon: image(),
      iconAlt: z.string(),
      nexus: z.string().startsWith(NEXUS_PREFIX),
      github: z.string().startsWith(GITHUB_PREFIX),
      /** True when the Modding page of Bloodborne Legendary Run installs and updates it. */
      companion: z.boolean(),
      patch: z.string(),
      targets: z.array(target).min(1),
      facts: z.array(z.object({ label: z.string(), text: z.string() })).default([]),
    }),
});

export const collections = { mods };

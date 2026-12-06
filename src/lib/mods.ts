import { getCollection, type CollectionEntry } from 'astro:content';

export type Mod = CollectionEntry<'mods'>;
export type ModTarget = Mod['data']['targets'][number];

/** Every mod, in the order the site lists them. */
export async function getMods(): Promise<Mod[]> {
  const mods = await getCollection('mods');
  return mods.sort((a, b) => a.data.order - b.data.order);
}

export const releasesUrl = (mod: Mod): string => `${mod.data.github}/releases/latest`;

export const TARGET_STATUS_LABEL: Record<ModTarget['status'], string> = {
  confirmed: 'confirmed in game',
  supported: 'supported',
  untested: 'not tested in game yet',
};

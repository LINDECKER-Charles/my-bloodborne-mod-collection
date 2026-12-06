import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, type Category } from '../data/categories';
import { LOCALES, type Locale, type Localized } from '../i18n/locales';

export type ModData = CollectionEntry<'mods'>['data'];
export type ModTarget = ModData['targets'][number];
type ModTextEntry = CollectionEntry<'modTexts'>;

/** A mod in one language: what every language shares, and its words in this one. */
export interface LocalizedMod {
  readonly id: string;
  readonly data: ModData;
  readonly text: ModTextEntry['data'];
  /** Its Markdown in this language, for `render()`. */
  readonly entry: ModTextEntry;
}

export interface CategoryGroup {
  readonly category: Category;
  readonly mods: readonly LocalizedMod[];
}

export interface Catalog {
  readonly locale: Locale;
  /** Every mod, in the order the site lists them. */
  readonly mods: readonly LocalizedMod[];
  /** The categories holding at least one mod, in their order. */
  readonly groups: readonly CategoryGroup[];
}

/** Every mod in `locale`. Fails the build when a mod lacks a language or a text has no mod. */
export async function getCatalog(locale: Locale): Promise<Catalog> {
  const [entries, texts] = await Promise.all([getCollection('mods'), getCollection('modTexts')]);
  assertEveryLanguage(
    entries.map((entry) => entry.id),
    texts.map((text) => text.id),
  );

  const textById = new Map(texts.map((text) => [text.id, text]));
  const mods = [...entries]
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry): LocalizedMod => {
      const text = textById.get(textId(entry.id, locale))!;
      return { id: entry.id, data: entry.data, text: text.data, entry: text };
    });

  const groups = CATEGORIES.map((category) => ({
    category,
    mods: mods.filter((mod) => mod.data.category === category.id),
  })).filter((group) => group.mods.length > 0);

  return { locale, mods, groups };
}

const textId = (modId: string, locale: Locale): string => `${modId}/${locale}`;

function assertEveryLanguage(modIds: readonly string[], textIds: readonly string[]): void {
  const expected = new Set(modIds.flatMap((id) => LOCALES.map((locale) => textId(id, locale))));
  const present = new Set(textIds);
  const missing = [...expected].filter((id) => !present.has(id));
  const orphans = [...present].filter((id) => !expected.has(id));
  if (missing.length === 0 && orphans.length === 0) return;
  throw new Error(
    [
      'src/content/mods: every mod folder needs mod.yaml and one <locale>.md per language.',
      ...missing.map((id) => `  missing text: ${id}.md`),
      ...orphans.map((id) => `  text without mod.yaml: ${id}.md`),
    ].join('\n'),
  );
}

export const categoryOf = (catalog: Catalog, mod: LocalizedMod): CategoryGroup => {
  const group = catalog.groups.find((candidate) => candidate.category.id === mod.data.category);
  if (!group) throw new Error(`No category group for ${mod.id}.`);
  return group;
};

export interface Related {
  /** `category` when the mods share the mod's category, `collection` when it has no sibling. */
  readonly scope: 'category' | 'collection';
  readonly mods: readonly LocalizedMod[];
}

/** At the foot of a mod's page: the rest of its category, or the rest of the collection. */
export function relatedMods(catalog: Catalog, mod: LocalizedMod, limit: number): Related {
  const others = catalog.mods.filter((candidate) => candidate.id !== mod.id);
  const siblings = others.filter((candidate) => candidate.data.category === mod.data.category);
  return siblings.length > 0
    ? { scope: 'category', mods: siblings.slice(0, limit) }
    : { scope: 'collection', mods: others.slice(0, limit) };
}

export const releasesUrl = (data: ModData): string => `${data.github}/releases/latest`;

/**
 * Where the full install guide lives: each mod's README in that language. The French READMEs
 * name the section differently from one mod to the next, so their link stops at the file.
 */
const INSTALL_GUIDE: Localized<(github: string) => string> = {
  en: (github) => `${github}#install`,
  fr: (github) => `${github}/blob/main/README.fr.md`,
};

export const installGuideUrl = (data: ModData, locale: Locale): string =>
  INSTALL_GUIDE[locale](data.github);

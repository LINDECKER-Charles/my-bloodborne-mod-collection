import type { Locale } from '../i18n/locales';
import { getCatalog } from './catalog';

/**
 * The static paths of the pages that exist once per mod or per category, in one language. Each
 * language has its own route file; they all build their paths here.
 */
export async function modPaths(locale: Locale) {
  const catalog = await getCatalog(locale);
  return catalog.mods.map((mod) => ({ params: { slug: mod.id }, props: { catalog, mod } }));
}

export async function categoryPaths(locale: Locale) {
  const catalog = await getCatalog(locale);
  return catalog.groups.map((group) => ({
    params: { category: group.category.id },
    props: { catalog, group },
  }));
}

import type { Localized } from '../i18n/locales';

/** In the order the site shows them. A mod's `category`, in its `mod.yaml`, is one of these. */
export const CATEGORY_IDS = ['items', 'summons'] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

export interface Category {
  readonly id: CategoryId;
  readonly name: Localized;
  /** One line under its title. */
  readonly intro: Localized;
  /** Meta description of its page: what a search result shows. */
  readonly description: Localized;
}

// A record, not a list: a category added to CATEGORY_IDS without its texts does not compile.
const DEFINITIONS: Readonly<Record<CategoryId, Omit<Category, 'id'>>> = {
  items: {
    name: { en: 'Items & inventory', fr: 'Objets et inventaire' },
    intro: { en: 'Consumables, tools and the storage.', fr: 'Consommables, outils et stockage.' },
    description: {
      en: 'Bloodborne mods for bbport and shadPS4 that change consumables, tools and the storage. Ready to use on Nexus Mods.',
      fr: 'Mods Bloodborne pour bbport et shadPS4 qui changent les consommables, les outils et le stockage. Prêts à l’emploi sur Nexus Mods.',
    },
  },
  summons: {
    name: { en: 'Summons & NPCs', fr: 'Invocations et PNJ' },
    intro: {
      en: 'Allies to call, characters to keep.',
      fr: 'Des alliés à appeler, des personnages à garder.',
    },
    description: {
      en: 'Bloodborne mods for bbport and shadPS4 about summons and NPCs: allies to call, characters to keep. Ready to use on Nexus Mods.',
      fr: 'Mods Bloodborne pour bbport et shadPS4 autour des invocations et des PNJ : des alliés à appeler, des personnages à garder.',
    },
  },
};

export const CATEGORIES: readonly Category[] = CATEGORY_IDS.map((id) => ({
  id,
  ...DEFINITIONS[id],
}));

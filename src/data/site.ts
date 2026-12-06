import type { Locale, Localized } from '../i18n/locales';

/** What the site says about itself in every language; its words per language are in `i18n/ui`. */
export const SITE = {
  name: 'Bloodborne Mod Collection',
  author: 'Bloodborne Legendary Run',
  repository: 'https://github.com/LINDECKER-Charles/my-bloodborne-mod-collection',
  themeColor: '#131718',
} as const;

const COMPANION_ORIGIN = 'https://bloodborne-legendary-run.com';

/** The companion app: its Windows build installs and updates part of the collection. */
export const COMPANION = {
  name: 'Bloodborne Legendary Run',
  origin: COMPANION_ORIGIN,
  nexus: 'https://www.nexusmods.com/bloodborne/mods/833',
  website: (locale: Locale): string => `${COMPANION_ORIGIN}/${locale}`,
  download: (locale: Locale): string => `${COMPANION_ORIGIN}/${locale}/download`,
} as const;

export const NEXUS_GAME = 'https://www.nexusmods.com/bloodborne';

export interface Resource {
  readonly name: string;
  readonly url: string;
  readonly text: Localized;
}

/** The building blocks shared by every mod, open source under the MIT license. */
export const LIBRARIES: readonly Resource[] = [
  {
    name: 'bloodborne-formats',
    url: 'https://github.com/LINDECKER-Charles/bloodborne-formats',
    text: {
      en: '.NET library that reads and writes Bloodborne’s file formats, byte for byte.',
      fr: 'Bibliothèque .NET qui lit et écrit les formats de fichiers de Bloodborne, à l’octet près.',
    },
  },
  {
    name: 'bbmod standard',
    url: 'https://github.com/LINDECKER-Charles/bloodborne-formats/blob/main/docs/bbmod/STANDARD.md',
    text: {
      en: 'Lets several mods change the same game files without overwriting each other.',
      fr: 'Permet à plusieurs mods de modifier les mêmes fichiers du jeu sans s’écraser.',
    },
  },
];

/** Third-party projects the mods run on, not affiliated with this collection. */
export const RUNTIMES: readonly Resource[] = [
  {
    name: 'bbport',
    url: 'https://github.com/Supermedo/bloodborne_pc',
    text: { en: 'Bloodborne PC port.', fr: 'Portage PC de Bloodborne.' },
  },
  {
    name: 'shadPS4',
    url: 'https://github.com/shadps4-emu/shadPS4',
    text: { en: 'PS4 emulator.', fr: 'Émulateur PS4.' },
  },
];

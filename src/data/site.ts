/** What the whole site says about itself: names, its own repository, its language. */
export const SITE = {
  name: 'Bloodborne Mod Collection',
  author: 'Bloodborne Legendary Run',
  title: 'Bloodborne Mod Collection — mods for bbport and shadPS4',
  description:
    'Bloodborne mods for bbport and shadPS4 by Bloodborne Legendary Run: ready to use for patch 1.09 on Nexus Mods, open source on GitHub.',
  repository: 'https://github.com/LINDECKER-Charles/my-bloodborne-mod-collection',
  lang: 'en',
  ogLocale: 'en_US',
  themeColor: '#131718',
} as const;

/** The companion app: its Windows build installs and updates part of the collection. */
export const COMPANION = {
  name: 'Bloodborne Legendary Run',
  website: 'https://bloodborne-legendary-run.com/en',
  download: 'https://bloodborne-legendary-run.com/en/download',
  nexus: 'https://www.nexusmods.com/bloodborne/mods/833',
} as const;

export const NEXUS_GAME = 'https://www.nexusmods.com/bloodborne';

export interface Resource {
  readonly name: string;
  readonly url: string;
  readonly text: string;
}

/** The building blocks shared by every mod, open source under the MIT license. */
export const LIBRARIES: readonly Resource[] = [
  {
    name: 'bloodborne-formats',
    url: 'https://github.com/LINDECKER-Charles/bloodborne-formats',
    text: '.NET library that reads and writes the file formats of Bloodborne (PS4, patch 1.09): DCX, BND4, PARAMDEF, PARAM, FMG, EMEVD, ESD and TPF. Every writer reproduces the game’s files byte for byte when nothing is changed.',
  },
  {
    name: 'bbmod standard',
    url: 'https://github.com/LINDECKER-Charles/bloodborne-formats/blob/main/docs/bbmod/STANDARD.md',
    text: 'Lets several mods change the same game files — gameparam, common.emevd, talk scripts, texts — without overwriting each other. Each mod ships a package; the merger writes a single merge for bbport or shadPS4.',
  },
];

/** Third-party projects the mods run on, not affiliated with this collection. */
export const RUNTIMES: readonly Resource[] = [
  {
    name: 'bbport',
    url: 'https://github.com/Supermedo/bloodborne_pc',
    text: 'Bloodborne PC port.',
  },
  {
    name: 'shadPS4',
    url: 'https://github.com/shadps4-emu/shadPS4',
    text: 'PS4 emulator.',
  },
];

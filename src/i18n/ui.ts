import type { Locale } from './locales';

/**
 * The interface's words, per language. A sentence here is shown for every mod: it must hold
 * for all of them, or move to the mod's own text.
 *
 * `install.*.html` strings are rendered as HTML: static markup only, never data.
 *
 * French text, here and in the content, puts a no-break space (U+00A0) before : ; ? !
 */
const en = {
  site: {
    title: 'Bloodborne Mod Collection — mods for bbport and shadPS4',
    description:
      'Bloodborne mods for bbport and shadPS4 by Bloodborne Legendary Run: ready to use for patch 1.09 on Nexus Mods, open source on GitHub.',
    byline: (author: string) => `by ${author}`,
    skip: 'Skip to content',
    sections: 'Sections',
    breadcrumb: 'Breadcrumb',
  },
  nav: {
    mods: 'Mods',
    companion: 'App',
    resources: 'Resources',
  },
  hero: {
    eyebrow: 'Bloodborne · patch 1.09 · bbport & shadPS4',
    headline: 'Fewer errands. More hunt.',
    lead: 'Mods for Bloodborne, ready to use on Nexus Mods and open source on GitHub.',
    browse: 'Browse the mods',
    companion: 'The companion app',
  },
  catalog: {
    eyebrow: 'The collection',
    title: 'Mods by category',
    categories: 'Categories',
    count: (count: number) => (count === 1 ? '1 mod' : `${count} mods`),
    seeAll: (count: number) => `See all ${count}`,
  },
  links: {
    nexus: 'Download on Nexus Mods',
    github: 'Source on GitHub',
    companionManages: (app: string) => `Manage it with ${app}`,
    companionApp: (app: string) => `Companion app: ${app}`,
  },
  targets: {
    label: 'Runs on',
    patch: (patch: string) => `Patch ${patch}`,
    status: {
      confirmed: 'confirmed in game',
      supported: 'supported',
      untested: 'not tested in game yet',
    },
  },
  mod: {
    eyebrow: 'Bloodborne mod',
    title: (name: string) => `${name} — Bloodborne mod for bbport & shadPS4`,
    howItWorks: 'How it works',
    install: 'Install',
    goodToKnow: 'Good to know',
    onGithub: 'On GitHub',
    guide: 'Full install guide',
    release: 'Latest release',
    issue: 'Report an issue',
    moreIn: (category: string) => `More in ${category}`,
    more: 'More mods',
  },
  install: {
    ready: {
      title: 'Ready to use',
      html: 'Patch 1.09, default settings, no executable. Extract it into bbport’s <code>mods</code> folder or shadPS4’s <code>&lt;game&gt;-mods</code> folder, then restart the game.',
      action: 'Nexus Mods',
    },
    tool: {
      title: 'With the tool',
      html: 'Builds the mod from your own dump of the game, alongside your other mods. Windows.',
      action: 'GitHub releases',
    },
    companion: {
      title: (app: string) => `With ${app}`,
      html: 'Its Windows app installs, updates and uninstalls the mod from its <strong>Modding</strong> page.',
      action: 'Download',
    },
  },
  category: {
    eyebrow: 'Category',
    title: (name: string) => `${name} — Bloodborne mods`,
    others: 'Other categories',
  },
  companion: {
    eyebrow: 'Companion app',
    lead: 'A Bloodborne guide and progress tracker.',
    text: 'Challenges, bosses, weapons and quests in one place. On Windows, its Modding page installs and updates several of these mods for you.',
    download: 'Download for Windows',
    website: 'Visit the website',
    nexus: 'On Nexus Mods',
    platforms: 'Web · Windows · Android (closed beta)',
    previewAlt:
      'The Bloodborne Legendary Run desktop app: its canvases of challenges, a zone’s loot and the titles to earn',
  },
  resources: {
    eyebrow: 'Resources',
    title: 'Under the hood',
    libraries: 'Libraries',
    librariesNote: 'Shared by every mod, MIT licensed.',
    runtimes: 'Where the mods run',
    runtimesNote: 'Third-party projects, not affiliated.',
  },
  footer: {
    elsewhere: 'Elsewhere',
    nexus: 'Bloodborne on Nexus Mods',
    repository: 'This site on GitHub',
    credits: 'Image credits',
    notice:
      'Unofficial fan project, not affiliated with or endorsed by FromSoftware or Sony Interactive Entertainment. Bloodborne is a trademark of Sony Interactive Entertainment. Game imagery © FromSoftware / Sony Interactive Entertainment, shown as fan content to present the mods.',
  },
  notFound: {
    title: 'Page not found',
    description: 'This page does not exist in the Bloodborne Mod Collection.',
    heading: 'Lost in the Nightmare',
    text: 'This page does not exist.',
    back: 'Back to the collection',
  },
};

export type Messages = typeof en;

const fr: Messages = {
  site: {
    title: 'Bloodborne Mod Collection — mods pour bbport et shadPS4',
    description:
      'Mods Bloodborne pour bbport et shadPS4 par Bloodborne Legendary Run : prêts à l’emploi pour la version 1.09 sur Nexus Mods, open source sur GitHub.',
    byline: (author: string) => `par ${author}`,
    skip: 'Aller au contenu',
    sections: 'Sections',
    breadcrumb: 'Fil d’Ariane',
  },
  nav: {
    mods: 'Mods',
    companion: 'Appli',
    resources: 'Ressources',
  },
  hero: {
    eyebrow: 'Bloodborne · version 1.09 · bbport & shadPS4',
    headline: 'Moins de corvées. Plus de chasse.',
    lead: 'Des mods pour Bloodborne, prêts à l’emploi sur Nexus Mods et open source sur GitHub.',
    browse: 'Voir les mods',
    companion: 'L’application compagnon',
  },
  catalog: {
    eyebrow: 'La collection',
    title: 'Les mods par catégorie',
    categories: 'Catégories',
    count: (count: number) => (count === 1 ? '1 mod' : `${count} mods`),
    seeAll: (count: number) => `Voir les ${count}`,
  },
  links: {
    nexus: 'Télécharger sur Nexus Mods',
    github: 'Sources sur GitHub',
    companionManages: (app: string) => `Le gérer avec ${app}`,
    companionApp: (app: string) => `Application compagnon : ${app}`,
  },
  targets: {
    label: 'Tourne sur',
    patch: (patch: string) => `Version ${patch}`,
    status: {
      confirmed: 'confirmé en jeu',
      supported: 'pris en charge',
      untested: 'pas encore testé en jeu',
    },
  },
  mod: {
    eyebrow: 'Mod Bloodborne',
    title: (name: string) => `${name} — mod Bloodborne pour bbport et shadPS4`,
    howItWorks: 'Comment ça marche',
    install: 'Installer',
    goodToKnow: 'Bon à savoir',
    onGithub: 'Sur GitHub',
    guide: 'Guide d’installation complet',
    release: 'Dernière version',
    issue: 'Signaler un problème',
    moreIn: (category: string) => `Aussi dans ${category}`,
    more: 'Autres mods',
  },
  install: {
    ready: {
      title: 'Prêt à l’emploi',
      html: 'Version 1.09, réglages par défaut, sans exécutable. À extraire dans le dossier <code>mods</code> de bbport ou le dossier <code>&lt;jeu&gt;-mods</code> de shadPS4, puis relancer le jeu.',
      action: 'Nexus Mods',
    },
    tool: {
      title: 'Avec l’outil',
      html: 'Construit le mod depuis votre propre dump du jeu, à côté de vos autres mods. Windows.',
      action: 'Releases GitHub',
    },
    companion: {
      title: (app: string) => `Avec ${app}`,
      html: 'Son application Windows installe, met à jour et désinstalle le mod depuis sa page <strong>Modding</strong>.',
      action: 'Télécharger',
    },
  },
  category: {
    eyebrow: 'Catégorie',
    title: (name: string) => `${name} — mods Bloodborne`,
    others: 'Autres catégories',
  },
  companion: {
    eyebrow: 'Application compagnon',
    lead: 'Un guide de Bloodborne et un suivi de progression.',
    text: 'Défis, boss, armes et quêtes au même endroit. Sous Windows, sa page Modding installe et met à jour plusieurs de ces mods pour vous.',
    download: 'Télécharger pour Windows',
    website: 'Voir le site',
    nexus: 'Sur Nexus Mods',
    platforms: 'Web · Windows · Android (bêta fermée)',
    previewAlt:
      'L’application de bureau Bloodborne Legendary Run : ses toiles de défis, le butin d’une zone et les titres à obtenir',
  },
  resources: {
    eyebrow: 'Ressources',
    title: 'Sous le capot',
    libraries: 'Bibliothèques',
    librariesNote: 'Communes à tous les mods, sous licence MIT.',
    runtimes: 'Où tournent les mods',
    runtimesNote: 'Projets tiers, sans lien avec la collection.',
  },
  footer: {
    elsewhere: 'Ailleurs',
    nexus: 'Bloodborne sur Nexus Mods',
    repository: 'Ce site sur GitHub',
    credits: 'Crédits des images',
    notice:
      'Projet de fan non officiel, sans lien avec FromSoftware ni Sony Interactive Entertainment, ni approuvé par eux. Bloodborne est une marque de Sony Interactive Entertainment. Images du jeu © FromSoftware / Sony Interactive Entertainment, présentées comme contenu de fan pour illustrer les mods.',
  },
  notFound: {
    title: 'Page introuvable',
    description: 'Cette page n’existe pas dans la Bloodborne Mod Collection.',
    heading: 'Perdu dans le Cauchemar',
    text: 'Cette page n’existe pas.',
    back: 'Retour à la collection',
  },
};

const MESSAGES: Readonly<Record<Locale, Messages>> = { en, fr };

export const ui = (locale: Locale): Messages => MESSAGES[locale];

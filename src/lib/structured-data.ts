import { COMPANION, SITE } from '../data/site';
import type { Locale } from '../i18n/locales';
import { releasesUrl, type LocalizedMod } from './catalog';

/** schema.org graphs: the publisher, the site, the collection, its categories and each mod. */

type JsonLd = Record<string, unknown>;

export interface Link {
  readonly name: string;
  readonly url: string;
}

const ORGANIZATION_ID = `${COMPANION.origin}/#organization`;

const publisher = (locale: Locale, logoUrl: string): JsonLd => ({
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: COMPANION.name,
  url: COMPANION.website(locale),
  logo: logoUrl,
});

const itemList = (items: readonly Link[]): JsonLd => ({
  '@type': 'ItemList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    url: item.url,
  })),
});

const breadcrumb = (trail: readonly Link[]): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((link, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: link.name,
    item: link.url,
  })),
});

export function homeGraph(args: {
  locale: Locale;
  url: string;
  title: string;
  description: string;
  logoUrl: string;
  mods: readonly Link[];
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      publisher(args.locale, args.logoUrl),
      {
        '@type': 'WebSite',
        '@id': `${args.url}#website`,
        name: SITE.name,
        url: args.url,
        description: args.description,
        inLanguage: args.locale,
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${args.url}#collection`,
        name: args.title,
        url: args.url,
        inLanguage: args.locale,
        isPartOf: { '@id': `${args.url}#website` },
        mainEntity: itemList(args.mods),
      },
    ],
  };
}

export function categoryGraph(args: {
  locale: Locale;
  url: string;
  title: string;
  description: string;
  home: Link;
  mods: readonly Link[];
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: args.title,
        description: args.description,
        url: args.url,
        inLanguage: args.locale,
        mainEntity: itemList(args.mods),
      },
      breadcrumb([args.home, { name: args.title, url: args.url }]),
    ],
  };
}

export function modGraph(args: {
  locale: Locale;
  mod: LocalizedMod;
  url: string;
  home: Link;
  category: Link;
  imageUrl: string;
  logoUrl: string;
}): JsonLd {
  const { data, text } = args.mod;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: data.name,
        description: text.description,
        url: args.url,
        image: args.imageUrl,
        inLanguage: args.locale,
        applicationCategory: 'GameApplication',
        applicationSubCategory: 'Game mod',
        operatingSystem: 'Windows',
        softwareRequirements: `Bloodborne (PS4, CUSA03173, patch ${data.patch}) on ${data.targets
          .map((target) => target.name)
          .join(' or ')}`,
        downloadUrl: data.nexus,
        installUrl: releasesUrl(data),
        license: 'https://opensource.org/license/mit',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: publisher(args.locale, args.logoUrl),
        sameAs: [data.nexus, data.github],
      },
      breadcrumb([args.home, args.category, { name: data.name, url: args.url }]),
    ],
  };
}

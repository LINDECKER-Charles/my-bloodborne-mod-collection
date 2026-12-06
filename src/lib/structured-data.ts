import { COMPANION, SITE } from '../data/site';
import { releasesUrl, type Mod } from './mods';

/** schema.org graphs: the publisher, the site, the collection, each mod and its breadcrumb. */

type JsonLd = Record<string, unknown>;

const publisher = (logoUrl: string): JsonLd => ({
  '@type': 'Organization',
  '@id': `${COMPANION.website}#organization`,
  name: COMPANION.name,
  url: COMPANION.website,
  logo: logoUrl,
});

export function homeGraph(args: {
  url: string;
  logoUrl: string;
  mods: readonly { name: string; url: string }[];
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      publisher(args.logoUrl),
      {
        '@type': 'WebSite',
        '@id': `${args.url}#website`,
        name: SITE.name,
        url: args.url,
        description: SITE.description,
        inLanguage: SITE.lang,
        publisher: { '@id': `${COMPANION.website}#organization` },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${args.url}#collection`,
        name: SITE.title,
        url: args.url,
        isPartOf: { '@id': `${args.url}#website` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: args.mods.map((mod, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: mod.name,
            url: mod.url,
          })),
        },
      },
    ],
  };
}

export function modGraph(args: {
  mod: Mod;
  url: string;
  homeUrl: string;
  imageUrl: string;
  logoUrl: string;
}): JsonLd {
  const { data } = args.mod;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: data.name,
        description: data.description,
        url: args.url,
        image: args.imageUrl,
        applicationCategory: 'GameApplication',
        applicationSubCategory: 'Game mod',
        operatingSystem: 'Windows',
        softwareRequirements: `Bloodborne (PS4, CUSA03173, patch ${data.patch}) on ${data.targets
          .map((target) => target.name)
          .join(' or ')}`,
        downloadUrl: data.nexus,
        installUrl: releasesUrl(args.mod),
        license: 'https://opensource.org/license/mit',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: publisher(args.logoUrl),
        sameAs: [data.nexus, data.github],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE.name, item: args.homeUrl },
          { '@type': 'ListItem', position: 2, name: data.name, item: args.url },
        ],
      },
    ],
  };
}

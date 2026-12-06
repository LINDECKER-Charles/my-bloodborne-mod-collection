/**
 * The site's languages. The default one is served at the root of the site, every other one
 * under its own prefix: `/` and `/fr/`, `/mods/<id>/` and `/fr/mods/<id>/`.
 */
export const LOCALES = ['en', 'fr'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

/** A value written once per language, for data that lives outside the translation files. */
export type Localized<T = string> = Readonly<Record<Locale, T>>;

interface LocaleInfo {
  /** The language's own name, as the language switch announces it. */
  readonly name: string;
  readonly ogLocale: string;
}

export const LOCALE_INFO: Localized<LocaleInfo> = {
  en: { name: 'English', ogLocale: 'en_US' },
  fr: { name: 'Français', ogLocale: 'fr_FR' },
};

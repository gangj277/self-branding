import en from './dictionaries/en.json';
import ko from './dictionaries/ko.json';

export type Dictionary = typeof en;
export type Locale = 'en' | 'ko';

export const locales: Locale[] = ['en', 'ko'];
export const defaultLocale: Locale = 'en';

const dictionaries: Record<Locale, Dictionary> = { en, ko };

export function getDictionary(locale: string): Dictionary {
  return dictionaries[locale as Locale] || dictionaries[defaultLocale];
}

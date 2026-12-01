export type Locale = 'fr' | 'en';
export type PageKey = 'home' | 'menu' | 'visit';

/** The single source of truth for localized route pairs. */
export const routes: Record<Locale, Record<PageKey, string>> = {
  fr: {
    home: '/',
    menu: '/menu/',
    visit: '/visite/',
  },
  en: {
    home: '/en/',
    menu: '/en/menu/',
    visit: '/en/visit/',
  },
};

export const localeTags: Record<Locale, string> = {
  fr: 'fr-CA',
  en: 'en-CA',
};

export const languageAlternates = {
  fr: 'fr-CA',
  en: 'en-CA',
  both: 'x-default',
} as const;

export function reservationRoute(locale: Locale): string {
  return `${routes[locale].visit}#reservation`;
}

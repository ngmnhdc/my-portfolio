/** Supported locales. */
export const LOCALES = ['en', 'vi'] as const

export type Locale = (typeof LOCALES)[number]

/** Locale used on the server render and when nothing else matches. */
export const DEFAULT_LOCALE: Locale = 'en'

/** localStorage key that remembers the visitor's chosen language. */
export const LOCALE_STORAGE_KEY = 'locale'

/** Returns true when the value is a supported locale. */
export function isLocale(value: unknown): value is Locale {
  return LOCALES.some((locale) => locale === value)
}

/**
 * Inline script that resolves the locale before first paint (stored choice, else browser language, else English),
 * sets <html lang> and, for non-default locales, marks the page as pending so the provider can reveal it after
 * switching language (avoids a flash of English).
 */
export const LOCALE_SCRIPT =
  `try{var l=localStorage.getItem('${LOCALE_STORAGE_KEY}');` +
  `if(l!=='en'&&l!=='vi'){l=(navigator.language||'').toLowerCase().indexOf('vi')===0?'vi':'${DEFAULT_LOCALE}'}` +
  `document.documentElement.lang=l;` +
  `if(l!=='${DEFAULT_LOCALE}')document.documentElement.setAttribute('data-locale-pending','')}catch(e){}`

'use client'

import { NextIntlClientProvider } from 'next-intl'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import en from '~/messages/en.json'
import vi from '~/messages/vi.json'
import { DEFAULT_LOCALE, isLocale, type Locale, LOCALE_STORAGE_KEY } from '~/lib/i18n/config'

const MESSAGES: Record<Locale, typeof en> = { en, vi }

/** Time zone used when next-intl formats dates, so output is stable across visitors. */
const TIME_ZONE = 'Asia/Ho_Chi_Minh'

const LocaleContext = createContext<(locale: Locale) => void>(() => {})

/**
 * Provides the active language. The locale is a client preference (static export, no URL prefix): the inline
 * script in the root layout resolves it before paint, this provider adopts it on mount and persists changes.
 */
export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE)

  /** Adopts the locale chosen by the inline script (stored choice or browser language). */
  useEffect(() => {
    const resolved = document.documentElement.lang
    if (isLocale(resolved)) setLocaleState(resolved)
  }, [])

  /** Reveals the page once the rendered language matches the one set on <html>. */
  useEffect(() => {
    const root = document.documentElement
    if (root.lang === locale || !isLocale(root.lang)) root.removeAttribute('data-locale-pending')
  }, [locale])

  /** Switches language, updates <html lang> and remembers the choice. */
  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    document.documentElement.lang = next
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const messages = useMemo(() => MESSAGES[locale], [locale])

  return (
    <LocaleContext.Provider value={setLocale}>
      <NextIntlClientProvider locale={locale} messages={messages} timeZone={TIME_ZONE}>
        {children}
      </NextIntlClientProvider>
    </LocaleContext.Provider>
  )
}

/** Returns the function that switches the active language. */
export function useSetLocale() {
  return useContext(LocaleContext)
}

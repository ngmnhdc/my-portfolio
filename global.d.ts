import type en from './messages/en.json'

/** Types next-intl keys and message shapes from messages/en.json (vi.json is checked by `npm run i18n:check`). */
declare module 'next-intl' {
  interface AppConfig {
    Locale: 'en' | 'vi'
    Messages: typeof en
  }
}

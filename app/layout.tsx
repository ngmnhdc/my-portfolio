import { GeistMono } from 'geist/font/mono'
import type { Metadata } from 'next'
import { Dock } from '~/components/dock'
import { Footer } from '~/components/footer'
import { LocaleProvider } from '~/components/locale-provider'
import { PageReveal } from '~/components/page-reveal'
import { ThemeProvider } from '~/components/theme'
import { profileData } from '~/lib/content'
import { LOCALE_SCRIPT } from '~/lib/i18n/config'
import en from '~/messages/en.json'
import { THEME_SCRIPT } from '~/lib/theme'
import './globals.css'

export const metadata: Metadata = {
  title: { default: profileData.name + ' | ' + en.content.profile.role, template: '%s — ' + profileData.name },
  description: 'Portfolio of ' + profileData.name + ', a frontend developer in Ho Chi Minh City.',
}

/** Root layout: theme, ambient background, dock and footer. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={GeistMono.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LOCALE_SCRIPT }} />
        <noscript>
          <style>{'html[data-locale-pending] body{visibility:visible}'}</style>
        </noscript>
      </head>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <LocaleProvider>
            <div className="column-guides" aria-hidden>
              <span className="column-guide-v" />
              <span className="column-guide-v" />
            </div>
            <main className="site-column flex-1 pt-6">
              <PageReveal className="section-rule pt-10">{children}</PageReveal>
            </main>
            <Footer />
            <Dock />
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

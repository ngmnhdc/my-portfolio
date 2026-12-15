import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import type { Metadata } from 'next'
import { Dock } from '~/components/dock'
import { Footer } from '~/components/footer'
import { ThemeProvider } from '~/components/theme'
import { profile } from '~/lib/content'
import { THEME_SCRIPT } from '~/lib/theme'
import './globals.css'

export const metadata: Metadata = {
  title: { default: profile.name + ' | ' + profile.role, template: '%s — ' + profile.name },
  description: 'Portfolio of ' + profile.name + ', a frontend developer and UI designer in Ho Chi Minh City.',
}

/** Root layout: theme, ambient background, dock and footer. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={GeistSans.variable + ' ' + GeistMono.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <div className="paper-grain" aria-hidden />
          <div className="column-guides" aria-hidden>
            <span className="column-guide-v" />
            <span className="column-guide-v" />
          </div>
          <main className="site-column flex-1 pt-6">
            <div className="section-rule pt-10">{children}</div>
          </main>
          <Footer />
          <Dock />
        </ThemeProvider>
      </body>
    </html>
  )
}

'use client'

import { useLocale, useTranslations } from 'next-intl'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { PrintImage } from '~/components/print-image'
import { ROUTES } from '~/lib/routes'
import { DOCK_AVATAR_SIZE, SHOW_THINKING } from '~/lib/ui'
import { AboutIcon, MoonIcon, ResumeIcon, SunIcon, ThinkingIcon, WorkIcon } from './icons'
import { useSetLocale } from './locale-provider'
import { useTheme } from './theme'

/** Keys of the dock labels in messages/*.json (`dock.<key>`). */
type DockLabelKey = 'home' | 'experience' | 'thinking' | 'about' | 'resume'

interface DockEntry {
  href: string
  labelKey: DockLabelKey
  goKey: string
  icon?: () => React.JSX.Element
}

const HOME: DockEntry = { href: ROUTES.home, labelKey: 'home', goKey: 'h' }

const ALL_ITEMS: DockEntry[] = [
  { href: ROUTES.about, labelKey: 'about', goKey: 'a', icon: AboutIcon },
  { href: ROUTES.experience, labelKey: 'experience', goKey: 'e', icon: WorkIcon },
  { href: ROUTES.thinking, labelKey: 'thinking', goKey: 't', icon: ThinkingIcon },
  { href: ROUTES.resume, labelKey: 'resume', goKey: 'r', icon: ResumeIcon },
]

/** Dock links currently shown (Thinking can be hidden with SHOW_THINKING). */
const ITEMS = ALL_ITEMS.filter((item) => SHOW_THINKING || item.href !== ROUTES.thinking)

/** Tooltip showing an item's label and its optional single-key shortcut. */
function DockTip({ label, goKey }: { label: string; goKey?: string }) {
  return (
    <span className="dock-tip" aria-hidden>
      <span>{label}</span>
      {goKey && (
        <span className="dock-tip-keys">
          <kbd className="dock-tip-key">{goKey.toUpperCase()}</kbd>
        </span>
      )}
    </span>
  )
}

/** Binds single-key shortcuts (H, W, T, A, R) to dock navigation. */
function useGoShortcuts() {
  const router = useRouter()

  useEffect(() => {
    const routes = new Map([HOME, ...ITEMS].map((entry) => [entry.goKey, entry.href]))
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if (event.metaKey || event.ctrlKey || event.altKey || target.closest('input, textarea, [contenteditable]')) return
      const href = routes.get(event.key.toLowerCase())
      if (href) router.push(href)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [router])
}

/** Fixed bottom-centre pill navigation with a language switch and a light/dark toggle. */
export function Dock() {
  const t = useTranslations('dock')
  const locale = useLocale()
  const setLocale = useSetLocale()
  const pathname = usePathname()
  const { toggleTheme } = useTheme()
  useGoShortcuts()

  const isActive = (href: string) => (href === ROUTES.home ? pathname === ROUTES.home : pathname.startsWith(href))
  const nextLocale = locale === 'en' ? 'vi' : 'en'
  const switchLabel = locale === 'en' ? t('switchToVi') : t('switchToEn')

  return (
    <nav className="dock" aria-label={t('nav')}>
      <span className="dock-glass" aria-hidden style={{ backdropFilter: 'blur(12px) saturate(1.25)', WebkitBackdropFilter: 'blur(12px) saturate(1.25)' }} />
      <Link
        href={HOME.href}
        className="dock-item"
        data-active={isActive(HOME.href) || undefined}
        aria-label={`${t(HOME.labelKey)}, ${HOME.goKey.toUpperCase()}`}
        aria-current={isActive(HOME.href) ? 'page' : undefined}
      >
        <span className="dock-avatar">
          <PrintImage src="/images/about.jpg" width={DOCK_AVATAR_SIZE} height={DOCK_AVATAR_SIZE} className="h-full w-full rounded-full" />
        </span>
        <DockTip label={t(HOME.labelKey)} goKey={HOME.goKey} />
      </Link>
      <span className="dock-rule" aria-hidden />
      {ITEMS.map(({ href, labelKey, goKey, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="dock-item"
          data-active={isActive(href) || undefined}
          aria-label={`${t(labelKey)}, ${goKey.toUpperCase()}`}
          aria-current={isActive(href) ? 'page' : undefined}
        >
          {Icon && <Icon />}
          <DockTip label={t(labelKey)} goKey={goKey} />
        </Link>
      ))}
      <span className="dock-rule" aria-hidden />
      <button type="button" className="dock-item hover:cursor-pointer" aria-label={switchLabel} onClick={() => setLocale(nextLocale)}>
        <span className="font-mono text-[0.6875rem] tracking-[0.04em]">{nextLocale.toUpperCase()}</span>
        <DockTip label={switchLabel} />
      </button>
      <button type="button" className="dock-item hover:cursor-pointer" aria-label={t('toggleTheme')} onClick={toggleTheme}>
        <span className="theme-icon-light">
          <SunIcon />
        </span>
        <span className="theme-icon-dark">
          <MoonIcon />
        </span>
      </button>
    </nav>
  )
}

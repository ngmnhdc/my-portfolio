'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { asset } from '~/lib/asset'
import { AboutIcon, MoonIcon, ResumeIcon, SunIcon, ThinkingIcon, WorkIcon } from './icons'
import { useTheme } from './theme'

interface DockEntry {
    href: string
    label: string
    goKey: string
    icon?: () => React.JSX.Element
}

const HOME: DockEntry = { href: '/', label: 'Home', goKey: 'h' }

const ITEMS: DockEntry[] = [
    { href: '/work', label: 'Work', goKey: 'w', icon: WorkIcon },
    { href: '/thinking', label: 'Thinking', goKey: 't', icon: ThinkingIcon },
    { href: '/about', label: 'About', goKey: 'a', icon: AboutIcon },
    { href: '/resume', label: 'Resume', goKey: 'r', icon: ResumeIcon },
]

/** Tooltip showing an item's label and its "G then key" shortcut. */
function DockTip({ label, goKey }: { label: string; goKey: string }) {
    return (
        <span className="dock-tip" aria-hidden>
            <span>{label}</span>
            <span className="dock-tip-keys">
                <kbd className="dock-tip-key">G</kbd>
                <kbd className="dock-tip-key">{goKey.toUpperCase()}</kbd>
            </span>
        </span>
    )
}

/** Binds "G then <key>" keyboard shortcuts to dock navigation. */
function useGoShortcuts() {
    const router = useRouter()
    const armed = useRef<number | null>(null)

    useEffect(() => {
        const routes = new Map([HOME, ...ITEMS].map((entry) => [entry.goKey, entry.href]))
        const onKey = (event: KeyboardEvent) => {
            const target = event.target as HTMLElement
            if (event.metaKey || event.ctrlKey || event.altKey || target.closest('input, textarea, [contenteditable]')) return
            const key = event.key.toLowerCase()
            if (armed.current !== null) {
                window.clearTimeout(armed.current)
                armed.current = null
                const href = routes.get(key)
                if (href) router.push(href)
            } else if (key === 'g') {
                armed.current = window.setTimeout(() => (armed.current = null), 1000)
            }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [router])
}

/** Fixed bottom-centre pill navigation with a light/dark toggle. */
export function Dock() {
    const pathname = usePathname()
    const { toggleTheme } = useTheme()
    useGoShortcuts()

    const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

    return (
        <nav className="dock" aria-label="Main navigation">
            <span className="dock-glass" aria-hidden style={{ backdropFilter: 'blur(12px) saturate(1.25)', WebkitBackdropFilter: 'blur(12px) saturate(1.25)' }} />
            <Link href={HOME.href} className="dock-item" data-active={isActive('/') || undefined} aria-label="Home, G then H" aria-current={isActive('/') ? 'page' : undefined}>
                <span className="dock-avatar">
                    <Image src={asset('/images/avatar.jpg')} alt="" width={26} height={26} />
                </span>
                <DockTip label={HOME.label} goKey={HOME.goKey} />
            </Link>
            <span className="dock-rule" aria-hidden />
            {ITEMS.map(({ href, label, goKey, icon: Icon }) => (
                <Link key={href} href={href} className="dock-item" data-active={isActive(href) || undefined} aria-label={`${label}, G then ${goKey.toUpperCase()}`} aria-current={isActive(href) ? 'page' : undefined}>
                    {Icon && <Icon />}
                    <DockTip label={label} goKey={goKey} />
                </Link>
            ))}
            <span className="dock-rule" aria-hidden />
            <button type="button" className="dock-item" aria-label="Toggle light / dark mode" onClick={toggleTheme}>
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

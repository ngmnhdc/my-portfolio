'use client'

import { createContext, useCallback, useContext } from 'react'

interface ThemeContextValue {
    toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue>({ toggleTheme: () => {} })

/**
 * Provides a light/dark toggle. The initial theme (stored choice, else system
 * preference) is applied before paint by the inline script in the root layout.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
    /** Flips the root theme class and remembers the choice. */
    const toggleTheme = useCallback(() => {
        const root = document.documentElement
        const next = root.classList.contains('dark') ? 'light' : 'dark'
        root.classList.remove('light', 'dark')
        root.classList.add(next)
        try {
            localStorage.setItem('theme', next)
        } catch {
            /* storage unavailable */
        }
    }, [])

    return <ThemeContext.Provider value={{ toggleTheme }}>{children}</ThemeContext.Provider>
}

/** Reads the theme toggle. */
export function useTheme() {
    return useContext(ThemeContext)
}

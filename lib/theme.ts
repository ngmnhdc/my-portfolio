/** localStorage key that remembers the visitor's chosen theme. */
export const THEME_STORAGE_KEY = 'theme'

/** Theme values. `system` is the stored default and follows the OS preference. */
export const THEME = {
  light: 'light',
  dark: 'dark',
  system: 'system',
} as const

/** Inline script that applies the theme class before first paint to avoid a flash. */
export const THEME_SCRIPT =
  `try{var t=localStorage.getItem('${THEME_STORAGE_KEY}')||'${THEME.system}';` +
  `var d=t==='${THEME.dark}'||(t==='${THEME.system}'&&matchMedia('(prefers-color-scheme: dark)').matches);` +
  `document.documentElement.classList.add(d?'${THEME.dark}':'${THEME.light}')}catch(e){}`

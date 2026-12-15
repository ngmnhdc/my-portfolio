/** Top-level site routes. */
export const ROUTES = {
  home: '/',
  work: '/work',
  experience: '/experience',
  thinking: '/thinking',
  about: '/about',
  resume: '/resume',
} as const

/** Path of a single project case study. */
export function workPath(slug: string): string {
  return `${ROUTES.work}/${slug}`
}

/** Path of a single post. */
export function thinkingPath(slug: string): string {
  return `${ROUTES.thinking}/${slug}`
}

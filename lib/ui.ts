import type { CSSProperties } from 'react'

/** Size in px of the avatar shown in the dock. */
export const DOCK_AVATAR_SIZE = 26

/** Entrance delay (ms) of the home portrait. */
export const HERO_PORTRAIT_DELAY = 80

/** Entrance delay (ms) of each home section heading. */
export const SECTION_DELAY = { experience: 120, work: 180, thinking: 240, now: 300 } as const

/** Entrance delay (ms) of the first work row, and the extra delay per following row. */
export const WORK_LIST_DELAY = 160
export const LIST_STAGGER = 50

/** Inline style that sets the `--enter-delay` custom property used by the entrance animations. */
export function enterDelay(ms: number): CSSProperties {
  return { '--enter-delay': `${ms}ms` } as CSSProperties
}

/** Temporarily hides the Thinking section on Home and its dock link; the pages and content stay in place. */
export const SHOW_THINKING = false

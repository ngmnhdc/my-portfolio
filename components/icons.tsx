const base = {
  width: 18,
  height: 18,
  viewBox: '0 0 18 18',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

/** Briefcase icon for Work. */
export const WorkIcon = () => (
  <svg {...base}>
    <rect x="2.5" y="5.5" width="13" height="9" rx="1.5" />
    <path d="M6.5 5.5V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5M2.5 9.5h13" />
  </svg>
)

/** Pen icon for Thinking. */
export const ThinkingIcon = () => (
  <svg {...base}>
    <path d="M3 15l.8-3.2L12.5 3.1a1.4 1.4 0 0 1 2 0l.4.4a1.4 1.4 0 0 1 0 2L6.2 14.2 3 15z" />
    <path d="M11 4.6l2.4 2.4" />
  </svg>
)

/** Person icon for About. */
export const AboutIcon = () => (
  <svg {...base}>
    <circle cx="9" cy="6" r="3" />
    <path d="M3 15.5c.8-2.6 3-4 6-4s5.2 1.4 6 4" />
  </svg>
)

/** Document icon for Resume. */
export const ResumeIcon = () => (
  <svg {...base}>
    <path d="M4.5 2.5h6l3 3v10h-9z" />
    <path d="M10.5 2.5v3h3M6.5 9h5M6.5 12h5" />
  </svg>
)

/** Sun icon, shown in light mode. */
export const SunIcon = () => (
  <svg {...base}>
    <circle cx="9" cy="9" r="3" />
    <path d="M9 1.75v1.5M9 14.75v1.5M1.75 9h1.5M14.75 9h1.5M3.87 3.87l1.06 1.06M13.07 13.07l1.06 1.06M3.87 14.13l1.06-1.06M13.07 4.93l1.06-1.06" />
  </svg>
)

/** Moon icon, shown in dark mode. */
export const MoonIcon = () => (
  <svg {...base}>
    <path d="M15 10.2A6.2 6.2 0 0 1 7.8 3a6.2 6.2 0 1 0 7.2 7.2z" />
  </svg>
)

const brand = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

/** GitHub mark (outline). */
export const GitHubIcon = () => (
  <svg {...brand}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

/** LinkedIn mark (outline). */
export const LinkedInIcon = () => (
  <svg {...brand}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

/** Envelope icon for email. */
export const MailIcon = () => (
  <svg {...brand}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="M3.5 7l8.5 6.5L20.5 7" />
  </svg>
)

/** Dribbble mark (outline). */
export const DribbbleIcon = () => (
  <svg {...brand}>
    <circle cx="12" cy="12" r="10" />
    <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
  </svg>
)

/** Facebook mark (outline). */
export const FacebookIcon = () => (
  <svg {...brand}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

/** Instagram mark (outline). */
export const InstagramIcon = () => (
  <svg {...brand}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <path d="M17.5 6.5h.01" />
  </svg>
)

/** Icon for each entry in `socials`, keyed by its label. */
export const SOCIAL_ICONS: Record<string, () => React.JSX.Element> = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Dribbble: DribbbleIcon,
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
}

/** Four-pointed star (sparkle), used as the marker of each experience entry. */
export const StarIcon = () => (
  <svg {...base} fill="currentColor" stroke="none">
    <path d="M9 1c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8z" />
  </svg>
)

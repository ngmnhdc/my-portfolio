import { profile, socials } from '~/lib/content'
import { DribbbleIcon, FacebookIcon, GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon } from './icons'

/** Icon for each entry in `socials`, keyed by its label. */
const SOCIAL_ICONS: Record<string, () => React.JSX.Element> = {
    GitHub: GitHubIcon,
    LinkedIn: LinkedInIcon,
    Dribbble: DribbbleIcon,
    Facebook: FacebookIcon,
    Instagram: InstagramIcon,
}

/** Icon-only links on the right of the footer: every social with a known icon, then email. */
const LINKS = [
    ...socials.flatMap(({ label, href }) => (SOCIAL_ICONS[label] ? [{ label, href, icon: SOCIAL_ICONS[label], external: true }] : [])),
    { label: 'Email', href: 'mailto:' + profile.email, icon: MailIcon, external: false },
]

/** Site footer: copyright line on the left, icon links on the right. */
export function Footer() {
    return (
        <footer className="site-column text-muted-foreground">
            <div className="section-rule mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-6 pb-12">
                <p className="font-mono text-xs tracking-[0.02em]">
                    © {new Date().getFullYear()} {profile.name}
                </p>
                <ul className="flex items-center gap-4">
                    {LINKS.map(({ label, href, icon: Icon, external }) => (
                        <li key={label}>
                            <a
                                className="footer-icon-link"
                                href={href}
                                aria-label={label}
                                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                            >
                                <Icon />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="section-rule pb-6" aria-hidden />
        </footer>
    )
}

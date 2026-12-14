import Image from 'next/image'
import Link from 'next/link'
import type { Post, Project, Section } from '~/lib/content'
import { asset } from '~/lib/asset'

/** Numbered section heading with boxed index and hatch strip. */
export function SectionTitle({ index, children, delay = 0 }: { index: string; children: React.ReactNode; delay?: number }) {
    return (
        <h2 className="section-tag enter" style={{ '--enter-delay': delay + 'ms' } as React.CSSProperties}>
            <span className="section-tag-index" aria-hidden>
                {index}
            </span>
            <span className="section-tag-hatch" aria-hidden />
            <span>{children}</span>
        </h2>
    )
}

/** Page header: mono eyebrow, title and optional intro. */
export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
    return (
        <header className="enter">
            <p className="page-eyebrow">{eyebrow}</p>
            <h1 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-[-0.03em] text-foreground">{title}</h1>
            {intro && <p className="page-introduction mt-3">{intro}</p>}
        </header>
    )
}

/** List row linking to a project: thumbnail, title, dotted leader and date. */
export function ProjectRow({ project }: { project: Project }) {
    return (
        <Link href={'/work/' + project.slug} className="blog-row hairline-top group">
            <span className="print-thumb">
                <Image src={asset(project.image)} alt="" width={128} height={88} />
            </span>
            <span className="min-w-0 shrink">
                <span className="block truncate text-xs text-muted-foreground">
                    {project.number} · {project.category}
                </span>
                <span className="blog-row-title block">{project.title}</span>
            </span>
            <span className="blog-row-leader" aria-hidden />
            <time className="blog-row-date">{project.date}</time>
        </Link>
    )
}

/** List row linking to a post: thumbnail, title, dotted leader and date. */
export function PostRow({ post }: { post: Post }) {
    return (
        <Link href={'/thinking/' + post.slug} className="blog-row hairline-top group">
            <span className="print-thumb">
                <Image src={asset(post.cover)} alt="" width={128} height={88} />
            </span>
            <span className="blog-row-title">{post.title}</span>
            <span className="blog-row-leader" aria-hidden />
            <time className="blog-row-date" dateTime={post.date}>
                {post.date.slice(5).replace('-', '/')}
            </time>
        </Link>
    )
}

/** Renders case-study or post sections as numbered prose. */
export function Prose({ sections }: { sections: Section[] }) {
    return (
        <div className="prose">
            {sections.map((section) => (
                <section key={section.title} className="contents">
                    <h2>{section.title}</h2>
                    {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.steps && (
                        <ol>
                            {section.steps.map((step, index) => (
                                <li key={step.title} className="hairline-top flex gap-4 py-3">
                                    <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
                                    <span>
                                        <strong className="font-medium text-foreground">{step.title}.</strong> {step.text}
                                    </span>
                                </li>
                            ))}
                        </ol>
                    )}
                </section>
            ))}
        </div>
    )
}

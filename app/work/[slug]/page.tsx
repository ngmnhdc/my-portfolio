import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProject, projects } from '~/lib/content'
import { asset } from '~/lib/asset'
import { Prose } from '~/components/ui'

interface Props {
    params: Promise<{ slug: string }>
}

/** Pre-renders one page per project for the static export. */
export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }))
}

/** Builds per-project page metadata. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const project = getProject((await params).slug)
    return project ? { title: project.title, description: project.summary } : {}
}

/** Case-study page: meta line, spec plate, hero image and prose. */
export default async function ProjectPage({ params }: Props) {
    const project = getProject((await params).slug)
    if (!project) notFound()

    return (
        <article>
            <Link href="/work" className="text-muted-foreground transition-colors hover:text-foreground">
                ← Work
            </Link>
            <header className="enter mt-8">
                <p className="page-eyebrow">{project.category}</p>
                <h1 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">{project.title}</h1>
                <p className="page-introduction mt-3">{project.summary}</p>
            </header>
            <dl className="spec-plate mt-8">
                <div>
                    <dt>No.</dt>
                    <dd>
                        <span className="spec-signal" />
                        {project.number}
                    </dd>
                </div>
                <div>
                    <dt>Date</dt>
                    <dd>{project.date}</dd>
                </div>
                <div className="col-span-2">
                    <dt>Stack</dt>
                    <dd>{project.stack.join(' · ')}</dd>
                </div>
            </dl>
            <Image
                src={asset(project.image)}
                alt={project.title + ' preview'}
                width={1200}
                height={750}
                className="mt-8 w-full rounded-[2px] shadow-[0_0_0_1px_var(--border)]"
            />
            <div className="mt-10">
                <Prose sections={project.sections} />
            </div>
            {project.liveUrl && (
                <p className="mt-10">
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="underline decoration-dotted underline-offset-4">
                        Visit the live site ↗
                    </a>
                </p>
            )}
        </article>
    )
}

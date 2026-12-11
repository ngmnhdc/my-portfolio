import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost, posts } from '~/lib/content'
import { Prose } from '~/components/ui'

interface Props {
    params: Promise<{ slug: string }>
}

/** Pre-renders one page per post for the static export. */
export function generateStaticParams() {
    return posts.map((post) => ({ slug: post.slug }))
}

/** Builds per-post page metadata. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = getPost((await params).slug)
    return post ? { title: post.title, description: post.summary } : {}
}

/** Post page: title, spec plate and prose. */
export default async function PostPage({ params }: Props) {
    const post = getPost((await params).slug)
    if (!post) notFound()

    return (
        <article>
            <Link href="/thinking" className="text-muted-foreground transition-colors hover:text-foreground">
                ← Thinking
            </Link>
            <header className="enter mt-8">
                <h1 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">{post.title}</h1>
                <p className="page-introduction mt-3">{post.summary}</p>
            </header>
            <dl className="spec-plate mt-8">
                <div>
                    <dt>Date</dt>
                    <dd>
                        <span className="spec-signal" />
                        {post.date}
                    </dd>
                </div>
                <div>
                    <dt>Sections</dt>
                    <dd>{post.sections.length}</dd>
                </div>
            </dl>
            <div className="mt-10">
                <Prose sections={post.sections} />
            </div>
        </article>
    )
}

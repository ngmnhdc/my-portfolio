import type { Metadata } from 'next'
import { posts } from '~/lib/content'
import { PageHeader, PostRow } from '~/components/ui'

export const metadata: Metadata = { title: 'Thinking' }

/** Writing index grouped by year. */
export default function ThinkingPage() {
    const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))].sort().reverse()

    return (
        <>
            <PageHeader eyebrow="Thinking" title="Notes & writing" intro="Short pieces on what I build and what I learn along the way." />
            {years.map((year) => (
                <section key={year} className="mt-10">
                    <p className="page-eyebrow mb-2">{year}</p>
                    <ul className="focus-list">
                        {posts
                            .filter((post) => post.date.startsWith(year))
                            .map((post) => (
                                <li key={post.slug}>
                                    <PostRow post={post} />
                                </li>
                            ))}
                    </ul>
                </section>
            ))}
        </>
    )
}

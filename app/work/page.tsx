import type { Metadata } from 'next'
import { projects } from '~/lib/content'
import { PageHeader, ProjectRow } from '~/components/ui'

export const metadata: Metadata = { title: 'Work' }

/** Work index: every project as a numbered row. */
export default function WorkPage() {
    return (
        <>
            <PageHeader eyebrow="Work" title="Selected projects" intro="Websites I have designed and built, from landing pages to a full storefront." />
            <ul className="focus-list mt-10">
                {projects.map((project) => (
                    <li key={project.slug}>
                        <ProjectRow project={project} />
                    </li>
                ))}
            </ul>
        </>
    )
}

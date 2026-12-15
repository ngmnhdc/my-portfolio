import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectView } from '~/components/views/project-view'
import { projectData } from '~/lib/content'
import { englishProjectMeta } from '~/lib/i18n/meta'

interface Props {
  params: Promise<{ slug: string }>
}

/** Pre-renders one page per project for the static export. */
export function generateStaticParams() {
  return projectData.map(({ slug }) => ({ slug }))
}

/** Builds per-project page metadata (English; the tab title follows the language on the client). */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const meta = englishProjectMeta((await params).slug)
  return meta ? { title: meta.title, description: meta.summary } : {}
}

/** Case-study route. */
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  if (!projectData.some((project) => project.slug === slug)) notFound()
  return <ProjectView slug={slug} />
}

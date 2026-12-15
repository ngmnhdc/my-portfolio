import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PostView } from '~/components/views/post-view'
import { postData } from '~/lib/content'
import { englishPostMeta } from '~/lib/i18n/meta'

interface Props {
  params: Promise<{ slug: string }>
}

/** Pre-renders one page per post for the static export. */
export function generateStaticParams() {
  return postData.map(({ slug }) => ({ slug }))
}

/** Builds per-post page metadata (English; the tab title follows the language on the client). */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const meta = englishPostMeta((await params).slug)
  return meta ? { title: meta.title, description: meta.summary } : {}
}

/** Post route. */
export default async function PostPage({ params }: Props) {
  const { slug } = await params
  if (!postData.some((post) => post.slug === slug)) notFound()
  return <PostView slug={slug} />
}

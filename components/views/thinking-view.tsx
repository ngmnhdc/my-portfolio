'use client'

import { useTranslations } from 'next-intl'
import { PageTitle } from '~/components/page-title'
import { PageHeader, PostRow } from '~/components/ui'
import { useContent } from '~/lib/i18n/content'

/** Writing index grouped by year. */
export function ThinkingView() {
  const t = useTranslations('thinking')
  const { posts } = useContent()
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))].sort().reverse()

  return (
    <>
      <PageTitle title={t('eyebrow')} />
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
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

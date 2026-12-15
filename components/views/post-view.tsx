'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { PageTitle } from '~/components/page-title'
import { Prose } from '~/components/ui'
import { useContent } from '~/lib/i18n/content'
import { ROUTES } from '~/lib/routes'

/** Post page: title, spec plate and prose. */
export function PostView({ slug }: { slug: string }) {
  const t = useTranslations('post')
  const post = useContent().posts.find((item) => item.slug === slug)
  if (!post) return null

  return (
    <article>
      <PageTitle title={post.title} />
      <Link href={ROUTES.thinking} className="text-muted-foreground transition-colors hover:text-foreground">
        {t('back')}
      </Link>
      <header className="enter mt-8">
        <h1 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">{post.title}</h1>
        <p className="page-introduction mt-3">{post.summary}</p>
      </header>
      <dl className="spec-plate mt-8">
        <div>
          <dt>{t('date')}</dt>
          <dd>
            <span className="spec-signal" />
            {post.date}
          </dd>
        </div>
        <div>
          <dt>{t('sections')}</dt>
          <dd>{post.sections.length}</dd>
        </div>
      </dl>
      <div className="mt-10">
        <Prose sections={post.sections} />
      </div>
    </article>
  )
}

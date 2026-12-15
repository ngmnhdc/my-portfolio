'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { PageTitle } from '~/components/page-title'
import { ROUTES } from '~/lib/routes'

/** 404 content. */
export function NotFoundView() {
  const t = useTranslations('notFound')

  return (
    <div className="enter pt-16">
      <PageTitle title={t('eyebrow')} />
      <p className="page-eyebrow">{t('eyebrow')}</p>
      <h1 className="mt-3 text-[1.75rem] font-semibold tracking-[-0.03em]">{t('title')}</h1>
      <p className="page-introduction mt-3">{t('text')}</p>
      <Link href={ROUTES.home} className="mt-6 inline-block underline decoration-dotted underline-offset-4">
        {t('home')}
      </Link>
    </div>
  )
}

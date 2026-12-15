'use client'

import { useTranslations } from 'next-intl'
import { PageTitle } from '~/components/page-title'
import { ExperienceTimeline, PageHeader } from '~/components/ui'
import { useContent } from '~/lib/i18n/content'

/** Experience: the same detailed timeline as the Experience section of the Resume page. */
export function ExperienceView() {
  const t = useTranslations('experience')
  const { experience } = useContent()

  return (
    <>
      <PageTitle title={t('eyebrow')} />
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <div className="mt-10">
        <ExperienceTimeline items={experience} detailed />
      </div>
    </>
  )
}

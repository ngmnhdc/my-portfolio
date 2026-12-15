'use client'

import { useTranslations } from 'next-intl'
import { PageTitle } from '~/components/page-title'
import { PageHeader, ProjectRow } from '~/components/ui'
import { useContent } from '~/lib/i18n/content'

/** Work index: every project as a numbered row. */
export function WorkView() {
  const t = useTranslations('work')
  const { projects } = useContent()

  return (
    <>
      <PageTitle title={t('eyebrow')} />
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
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

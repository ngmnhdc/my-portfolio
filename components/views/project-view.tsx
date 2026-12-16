'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import { PageTitle } from '~/components/page-title'
import { Prose } from '~/components/ui'
import { asset } from '~/lib/asset'
import { useContent } from '~/lib/i18n/content'
import { ROUTES } from '~/lib/routes'

/** Case-study page: meta line, spec plate, hero image and prose. */
export function ProjectView({ slug }: { slug: string }) {
  const t = useTranslations('project')
  const project = useContent().projects.find((item) => item.slug === slug)
  if (!project) return null

  return (
    <article>
      <PageTitle title={project.title} />
      <Link href={ROUTES.work} className="text-muted-foreground transition-colors hover:text-foreground">
        {t('back')}
      </Link>
      <header className="enter mt-8">
        <p className="page-eyebrow">{project.category}</p>
        <h1 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">{project.title}</h1>
        <p className="page-introduction mt-3">{project.summary}</p>
      </header>
      <dl className="spec-plate mt-8">
        <div>
          <dt>{t('no')}</dt>
          <dd>
            <span className="spec-signal" />
            {project.number}
          </dd>
        </div>
        <div>
          <dt>{t('date')}</dt>
          <dd>{project.date}</dd>
        </div>
        <div className="col-span-2">
          <dt>{t('stack')}</dt>
          <dd>{project.stack.join(' · ')}</dd>
        </div>
      </dl>
      <Image
        src={asset(project.image)}
        alt={t('preview', { title: project.title })}
        width={1200}
        height={750}
        className="mt-8 w-full rounded-[2px] shadow-[0_0_0_1px_var(--border)]"
      />
      <div className="mt-10">
        <Prose sections={project.sections} />
      </div>
      {project.liveUrl && (
        <p className="mt-10">
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="underline decoration-dotted underline-offset-4">
            {t('visit')}
          </a>
        </p>
      )}
    </article>
  )
}

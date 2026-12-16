'use client'

import { useTranslations } from 'next-intl'
import { StarIcon } from '~/components/icons'
import { PageTitle } from '~/components/page-title'
import { ExperienceTimeline, PageHeader, SectionTitle, SkillGroups } from '~/components/ui'
import { asset } from '~/lib/asset'
import { useContent } from '~/lib/i18n/content'

/** Resume: summary, highlights, skills, experience, education and personal projects with a CV download. */
export function ResumeView() {
  const t = useTranslations('resume')
  const { profile, highlights, skills, experience, education, projects } = useContent()

  return (
    <>
      <PageTitle title={t('eyebrow')} />
      <PageHeader eyebrow={t('eyebrow')} title={profile.name} intro={profile.role + ' · ' + profile.location} />
      <p className="mt-4">
        <a
          href={asset(profile.cvPath)}
          download
          className="inline-block rounded-full bg-foreground px-4 py-2 text-background transition-transform active:scale-[0.97]"
        >
          {t('download')}
        </a>
      </p>

      <section className="section">
        <SectionTitle index="01">{t('summary')}</SectionTitle>
        <p className="page-introduction mt-4">{profile.bio.join(' ')}</p>
        <ul className="mt-4">
          {highlights.map((item) => (
            <li key={item} className="hairline-top page-introduction flex items-center gap-3 py-3">
              <span className="item-star mt-0.5 size-3.5" aria-hidden>
                <StarIcon />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <SectionTitle index="02">{t('technicalSkills')}</SectionTitle>
        <SkillGroups groups={skills} />
      </section>

      <section className="section">
        <SectionTitle index="03">{t('experience')}</SectionTitle>
        <div className="mt-6">
          <ExperienceTimeline items={experience} detailed />
        </div>
      </section>

      <section className="section">
        <SectionTitle index="04">{t('education')}</SectionTitle>
        <ul className="mt-4">
          {education.map((item) => (
            <li key={item.school} className="hairline-top py-3">
              <div className="flex justify-between gap-4">
                <span className="font-medium">{item.school}</span>
                <span className="shrink-0 text-muted-foreground">{item.period}</span>
              </div>
              <p className="text-muted-foreground">{item.degree}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <SectionTitle index="05">{t('personalProjects')}</SectionTitle>
        <ul className="mt-4">
          {projects.map((project) => (
            <li key={project.slug} className="hairline-top py-3">
              <div className="flex justify-between gap-4">
                <span className="font-medium">{project.title}</span>
                <span className="shrink-0 text-muted-foreground tabular-nums">{project.date}</span>
              </div>
              <p className="page-introduction">{project.summary}</p>
              <p className="text-body-md text-muted-foreground">{project.stack.join(' · ')}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import { PageTitle } from '~/components/page-title'
import { ExperienceTimeline, PostRow, ProjectRow, SectionTitle } from '~/components/ui'
import { asset } from '~/lib/asset'
import { useContent } from '~/lib/i18n/content'
import { ROUTES } from '~/lib/routes'
import { enterDelay, HERO_PORTRAIT_DELAY, LIST_STAGGER, SECTION_DELAY, SHOW_THINKING, WORK_LIST_DELAY } from '~/lib/ui'

/** Home: intro, experience, selected work, latest writing and a "now" note. */
export function HomeView() {
  const t = useTranslations('home')
  const { profile, experience, projects, posts, now } = useContent()

  return (
    <>
      <PageTitle />
      <div className="flex flex-col-reverse justify-between gap-10 sm:flex-row sm:items-start">
        <div className="enter max-w-[19rem]">
          <p className="page-eyebrow">{profile.eyebrow}</p>
          <h1 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">{profile.headline}</h1>
          <div className="mt-4 flex flex-col gap-3">
            {profile.bio.map((paragraph) => (
              <p key={paragraph} className="page-introduction">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="enter w-[9.35rem] shrink-0 sm:w-48" style={enterDelay(HERO_PORTRAIT_DELAY)}>
          <Image
            src={asset('/images/avatar.jpg')}
            alt={profile.name}
            width={384}
            height={384}
            priority
            className="aspect-square rounded-[2px] object-cover shadow-[0_0_0_1px_var(--border)] grayscale-[0.3]"
          />
        </div>
      </div>

      <section className="section">
        <div className="flex items-center justify-between gap-4">
          <SectionTitle index="01" delay={SECTION_DELAY.experience}>
            {t('experience')}
          </SectionTitle>
          <Link href={ROUTES.resume} className="enter text-muted-foreground transition-colors hover:text-foreground">
            {t('fullResume')}
          </Link>
        </div>
        <div className="mt-6">
          <ExperienceTimeline items={experience} />
        </div>
      </section>

      <section className="section">
        <div className="flex items-center justify-between gap-4">
          <SectionTitle index="02" delay={SECTION_DELAY.work}>
            {t('selectedWork')}
          </SectionTitle>
          <Link href={ROUTES.work} className="enter text-muted-foreground transition-colors hover:text-foreground">
            {t('viewAll')}
          </Link>
        </div>
        <ul className="focus-list mt-4">
          {projects.map((project, index) => (
            <li key={project.slug} className="enter-swing" style={enterDelay(WORK_LIST_DELAY + index * LIST_STAGGER)}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      </section>

      {SHOW_THINKING && (
        <section className="section">
          <div className="flex items-center justify-between gap-4">
            <SectionTitle index="03" delay={SECTION_DELAY.thinking}>
              {t('thinking')}
            </SectionTitle>
            <Link href={ROUTES.thinking} className="enter text-muted-foreground transition-colors hover:text-foreground">
              {t('viewAll')}
            </Link>
          </div>
          <ul className="focus-list mt-4">
            {posts.map((post) => (
              <li key={post.slug}>
                <PostRow post={post} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="section">
        <SectionTitle index={SHOW_THINKING ? '04' : '03'} delay={SECTION_DELAY.now}>
          {t('now')}
        </SectionTitle>
        <p className="page-introduction mt-4">{now}</p>
      </section>
    </>
  )
}

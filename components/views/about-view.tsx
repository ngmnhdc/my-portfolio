'use client'

import { useTranslations } from 'next-intl'
// import Image from 'next/image' // used by the About photo, currently commented out below
import { SOCIAL_ICONS, StarIcon } from '~/components/icons'
import { PageTitle } from '~/components/page-title'
import { PageHeader, SectionTitle, SkillGroups } from '~/components/ui'
// import { asset } from '~/lib/asset' // used by the About photo, currently commented out below
import { socials } from '~/lib/content'
import { useContent } from '~/lib/i18n/content'

/** About: headshot, bio, highlights, education, skills, convictions and contact form. */
export function AboutView() {
  const t = useTranslations('about')
  const { profile, highlights, education, skills, convictions } = useContent()

  return (
    <>
      <PageTitle title={t('eyebrow')} />
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} />
      {/* Temporarily hidden: the About photo now lives in the dock's Home item.
      <Image
        src={asset('/images/about.jpg')}
        alt={profile.name}
        width={1000}
        height={750}
        className="mt-8 aspect-[4/3] w-full rounded-[2px] object-cover shadow-[0_0_0_1px_var(--border)] grayscale-[0.3]"
      /> */}
      <div className="mt-8 flex flex-col gap-3">
        {profile.bio.map((paragraph) => (
          <p key={paragraph} className="page-introduction">
            {paragraph}
          </p>
        ))}
      </div>

      <section className="section">
        <SectionTitle index="01">{t('highlights')}</SectionTitle>
        <ul className="mt-4">
          {highlights.map((item) => (
            <li key={item} className="hairline-top page-introduction flex gap-3 py-3">
              <span className="item-star mt-0.5 size-3.5" aria-hidden>
                <StarIcon />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <SectionTitle index="02">{t('education')}</SectionTitle>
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
        <SectionTitle index="03">{t('skills')}</SectionTitle>
        <SkillGroups groups={skills} />
      </section>

      {/* <section className="section">
        <SectionTitle index="04">{t('convictions')}</SectionTitle>
        <ul className="mt-4">
          {convictions.map((item) => (
            <li key={item.title} className="hairline-top py-3">
              <p className="font-medium">{item.title}</p>
              <p className="page-introduction">{item.text}</p>
            </li>
          ))}
        </ul>
      </section> */}

      <section className="section">
        <SectionTitle index="04">{t('contact')}</SectionTitle>
        <dl className="spec-plate spec-plate-flow !mt-4">
          <div>
            <dt>{t('email')}</dt>
            <dd>
              <a href={'mailto:' + profile.email}>{profile.email}</a>
            </dd>
          </div>
          <div>
            <dt>{t('phone')}</dt>
            <dd>{profile.phoneMasked}</dd>
          </div>
          <div>
            <dt>{t('basedIn')}</dt>
            <dd>{t('basedInValue')}</dd>
          </div>
        </dl>
        <ul className="mt-4 flex flex-wrap gap-2">
          {socials.map(({ label, href }) => {
            const Icon = SOCIAL_ICONS[label]
            return (
              <li key={label}>
                <a className="skill-chip inline-flex items-center gap-2" href={href} target="_blank" rel="noreferrer">
                  {Icon && <Icon />}
                  {label}
                </a>
              </li>
            )
          })}
        </ul>
        {/* <div className="mt-8">
          <ContactForm />
        </div> */}
      </section>
    </>
  )
}

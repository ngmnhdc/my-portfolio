'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { StarIcon } from '~/components/icons'
import { PrintImage } from '~/components/print-image'
import type { Experience, Post, Project, Section, SkillGroup } from '~/lib/content'
import { thinkingPath, workPath } from '~/lib/routes'
import { enterDelay } from '~/lib/ui'

/** Numbered section heading with boxed index and hatch strip. */
export function SectionTitle({ index, children, delay = 0 }: { index: string; children: React.ReactNode; delay?: number }) {
  return (
    <h2 className="section-tag enter" style={enterDelay(delay)}>
      <span className="section-tag-index" aria-hidden>
        {index}
      </span>
      <span className="section-tag-hatch" aria-hidden />
      <span>{children}</span>
    </h2>
  )
}

/** Page header: mono eyebrow, title and optional intro. */
export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="enter">
      <p className="page-eyebrow">{eyebrow}</p>
      <h1 className="mt-3 text-heading-lg-semibold text-foreground">{title}</h1>
      {intro && <p className="page-introduction mt-3">{intro}</p>}
    </header>
  )
}

/** List row linking to a project: thumbnail, title, dotted leader and date. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <Link href={workPath(project.slug)} className="blog-row hairline-top group">
      <span className="print-thumb">
        <PrintImage src={project.image} width={128} height={88} className="h-full w-full rounded-[1px]" />
      </span>
      <span className="min-w-0 shrink">
        <span className="block truncate text-body-md text-muted-foreground">
          {project.number} · {project.category}
        </span>
        <span className="blog-row-title block">{project.title}</span>
      </span>
      <span className="blog-row-leader" aria-hidden />
      <time className="blog-row-date">{project.date}</time>
    </Link>
  )
}

/** List row linking to a post: thumbnail, title, dotted leader and date. */
export function PostRow({ post }: { post: Post }) {
  return (
    <Link href={thinkingPath(post.slug)} className="blog-row hairline-top group">
      <span className="print-thumb">
        <PrintImage src={post.cover} width={128} height={88} className="h-full w-full rounded-[1px]" />
      </span>
      <span className="blog-row-title">{post.title}</span>
      <span className="blog-row-leader" aria-hidden />
      <time className="blog-row-date" dateTime={post.date}>
        {post.date.slice(5).replace('-', '/')}
      </time>
    </Link>
  )
}

/** Renders case-study or post sections as numbered prose. */
export function Prose({ sections }: { sections: Section[] }) {
  return (
    <div className="prose">
      {sections.map((section) => (
        <section key={section.title} className="contents">
          <h2>{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.steps && (
            <ol>
              {section.steps.map((step, index) => (
                <li key={step.title} className="hairline-top flex gap-4 py-3">
                  <span className="font-mono text-body-md text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <strong className="font-medium text-foreground">{step.title}.</strong> {step.text}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}
    </div>
  )
}

/** Bulleted list used inside a timeline entry. */
function TimelineBullets({ label, items }: { label?: string; items: string[] }) {
  return (
    <>
      {label && <p className="mt-4 font-mono text-body-md text-muted-foreground uppercase">{label}</p>}
      <ul className="page-introduction mt-2 flex list-disc flex-col gap-1 pl-5 marker:text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  )
}

/** Vertical timeline of professional projects; "detailed" adds the summary, features and responsibilities. */
export function ExperienceTimeline({ items, detailed = false }: { items: Experience[]; detailed?: boolean }) {
  const t = useTranslations('resume')

  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.title} className="timeline-item">
          <span className="timeline-star" aria-hidden>
            <StarIcon />
          </span>
          <p className="font-mono text-body-md tracking-[0.02em] text-muted-foreground">{item.period}</p>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
            <span className="font-medium text-foreground font-mono uppercase">{item.title}</span>
            <span className="font-mono text-body-md tracking-[0.02em] text-muted-foreground">{item.role}</span>
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {item.stack.map((skill) => (
              <li key={skill} className="skill-chip">
                {skill}
              </li>
            ))}
          </ul>
          {detailed && (
            <>
              <p className="page-introduction mt-4">{item.summary}</p>
              <TimelineBullets label={t('whatIBuilt')} items={item.features} />
              <TimelineBullets label={t('responsibilities')} items={item.duties} />
            </>
          )}
        </li>
      ))}
    </ol>
  )
}

/** Skills as bordered mono chips, grouped under small labels. */
export function SkillGroups({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="mt-6 flex flex-col gap-4">
      {groups.map(({ group, items }) => (
        <div key={group}>
          <p className="mb-2 flex items-center gap-3 font-mono text-muted-foreground uppercase">
            <span className="item-star size-3.5" aria-hidden>
              <StarIcon />
            </span>
            {group}
          </p>
          <ul className="flex flex-wrap gap-2">
            {items.map((item) => (
              <li key={item} className="skill-chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

import type { Metadata } from 'next'
import { ExperienceTimeline, PageHeader, SectionTitle, SkillGroups } from '~/components/ui'
import { asset } from '~/lib/asset'
import { education, experience, highlights, profile, projects, skills } from '~/lib/content'

export const metadata: Metadata = { title: 'Resume' }

/** Resume: summary, highlights, skills, experience, education and personal projects with a CV download. */
export default function ResumePage() {
  return (
    <>
      <PageHeader eyebrow="Resume" title={profile.name} intro={profile.role + ' · ' + profile.location} />
      <p className="mt-4">
        <a
          href={asset(profile.cvPath)}
          download
          className="inline-block rounded-full bg-foreground px-4 py-2 text-background transition-transform active:scale-[0.97]"
        >
          Download CV (PDF)
        </a>
      </p>

      <section className="section">
        <SectionTitle index="01">Summary</SectionTitle>
        <p className="page-introduction mt-4">{profile.bio.join(' ')}</p>
        <ul className="mt-4">
          {highlights.map((item) => (
            <li key={item} className="hairline-top page-introduction py-3">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <SectionTitle index="02">Technical skills</SectionTitle>
        <SkillGroups groups={skills} />
      </section>

      <section className="section">
        <SectionTitle index="03">Experience</SectionTitle>
        <div className="mt-6">
          <ExperienceTimeline items={experience} detailed />
        </div>
      </section>

      <section className="section">
        <SectionTitle index="04">Education</SectionTitle>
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
        <SectionTitle index="05">Personal projects</SectionTitle>
        <ul className="mt-4">
          {projects.map((project) => (
            <li key={project.slug} className="hairline-top py-3">
              <div className="flex justify-between gap-4">
                <span className="font-medium">{project.title}</span>
                <span className="shrink-0 text-muted-foreground tabular-nums">{project.date}</span>
              </div>
              <p className="page-introduction">{project.summary}</p>
              <p className="text-xs text-muted-foreground">{project.stack.join(' · ')}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

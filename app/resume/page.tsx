import type { Metadata } from 'next'
import { PageHeader, SectionTitle } from '~/components/ui'
import { asset } from '~/lib/asset'
import { education, profile, projects, skills } from '~/lib/content'

export const metadata: Metadata = { title: 'Resume' }

/** Resume: summary, education, projects and skills with a CV download. */
export default function ResumePage() {
    return (
        <>
            <PageHeader eyebrow="Resume" title={profile.name} intro={profile.role + ' · ' + profile.location} />
            <p className="mt-4">
                <a href={asset(profile.cvPath)} download className="inline-block rounded-full bg-foreground px-4 py-2 text-background transition-transform active:scale-[0.97]">
                    Download CV (PDF)
                </a>
            </p>

            <section className="section">
                <SectionTitle index="01">Summary</SectionTitle>
                <p className="page-introduction mt-4">{profile.bio.join(' ')}</p>
            </section>

            <section className="section">
                <SectionTitle index="02">Education</SectionTitle>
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
                <SectionTitle index="03">Projects</SectionTitle>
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

            <section className="section">
                <SectionTitle index="04">Skills</SectionTitle>
                <dl className="mt-4">
                    {skills.map((group) => (
                        <div key={group.group} className="hairline-top flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
                            <dt className="w-44 shrink-0 text-muted-foreground">{group.group}</dt>
                            <dd>{group.items.join(', ')}</dd>
                        </div>
                    ))}
                </dl>
            </section>
        </>
    )
}

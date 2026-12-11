import type { Metadata } from 'next'
import Image from 'next/image'
import { ContactForm } from '~/components/contact-form'
import { PageHeader, SectionTitle } from '~/components/ui'
import { asset } from '~/lib/asset'
import { convictions, education, profile, skills, socials } from '~/lib/content'

export const metadata: Metadata = { title: 'About' }

/** About: headshot, bio, education, skills, convictions and contact form. */
export default function AboutPage() {
    return (
        <>
            <PageHeader eyebrow="About" title="Designing with a developer's eye." />
            <Image
                src={asset('/images/about.jpg')}
                alt={profile.name}
                width={1000}
                height={750}
                className="mt-8 aspect-[4/3] w-full rounded-[2px] object-cover shadow-[0_0_0_1px_var(--border)] grayscale-[0.3]"
            />
            <div className="mt-8 flex flex-col gap-3">
                {profile.bio.map((paragraph) => (
                    <p key={paragraph} className="page-introduction">
                        {paragraph}
                    </p>
                ))}
            </div>

            <section className="section">
                <SectionTitle index="01">Education</SectionTitle>
                <ul className="mt-4">
                    {education.map((item) => (
                        <li key={item.school} className="hairline-top py-3">
                            <div className="flex justify-between gap-4">
                                <span className="font-medium">{item.school}</span>
                                <span className="shrink-0 text-muted-foreground">{item.period}</span>
                            </div>
                            <p className="text-muted-foreground">{item.degree}</p>
                            <p className="page-introduction mt-1">{item.note}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="section">
                <SectionTitle index="02">Skills</SectionTitle>
                <dl className="mt-4">
                    {skills.map((group) => (
                        <div key={group.group} className="hairline-top flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
                            <dt className="w-44 shrink-0 text-muted-foreground">{group.group}</dt>
                            <dd>{group.items.join(', ')}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="section">
                <SectionTitle index="03">Convictions</SectionTitle>
                <ul className="mt-4">
                    {convictions.map((item) => (
                        <li key={item.title} className="hairline-top py-3">
                            <p className="font-medium">{item.title}</p>
                            <p className="page-introduction">{item.text}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="section">
                <SectionTitle index="04">Contact</SectionTitle>
                <dl className="spec-plate mt-4">
                    <div>
                        <dt>Email</dt>
                        <dd>
                            <a href={'mailto:' + profile.email}>{profile.email}</a>
                        </dd>
                    </div>
                    <div>
                        <dt>Phone</dt>
                        <dd>{profile.phoneMasked}</dd>
                    </div>
                    <div className="col-span-2">
                        <dt>Based in</dt>
                        <dd>Ho Chi Minh City</dd>
                    </div>
                </dl>
                <p className="mt-3 flex flex-wrap gap-x-4 text-muted-foreground">
                    {socials.map((social) => (
                        <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="hover:text-foreground">
                            {social.label}
                        </a>
                    ))}
                </p>
                <div className="mt-8">
                    <ContactForm />
                </div>
            </section>
        </>
    )
}

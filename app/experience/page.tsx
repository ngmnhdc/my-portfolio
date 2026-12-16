import type { Metadata } from 'next'
import { ExperienceView } from '~/components/views/experience-view'

export const metadata: Metadata = { title: 'Experience' }

/** Experience route. */
export default function ExperiencePage() {
  return <ExperienceView />
}

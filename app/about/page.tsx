import type { Metadata } from 'next'
import { AboutView } from '~/components/views/about-view'

export const metadata: Metadata = { title: 'About' }

/** About route. */
export default function AboutPage() {
  return <AboutView />
}

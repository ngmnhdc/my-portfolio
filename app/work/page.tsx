import type { Metadata } from 'next'
import { WorkView } from '~/components/views/work-view'

export const metadata: Metadata = { title: 'Work' }

/** Work route. */
export default function WorkPage() {
  return <WorkView />
}

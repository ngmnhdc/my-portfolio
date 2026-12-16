import type { Metadata } from 'next'
import { ThinkingView } from '~/components/views/thinking-view'

export const metadata: Metadata = { title: 'Thinking' }

/** Thinking route. */
export default function ThinkingPage() {
  return <ThinkingView />
}

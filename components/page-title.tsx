'use client'

import { useEffect } from 'react'
import { useContent } from '~/lib/i18n/content'

/** Sets the browser tab title in the active language ("<title> — <name>", or "<name> | <role>" on Home). */
export function PageTitle({ title }: { title?: string }) {
  const { profile } = useContent()

  useEffect(() => {
    document.title = title ? `${title} — ${profile.name}` : `${profile.name} | ${profile.role}`
  }, [title, profile.name, profile.role])

  return null
}

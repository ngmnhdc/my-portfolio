'use client'

import { AsciiReveal } from 'ascii-reveal';
import { usePathname } from 'next/navigation';

export function PageReveal({ className, children }: { className?: string; children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <AsciiReveal
      key={pathname}
      className={className}
      revealOnHydrate
      preset="blueprint"
      origin="pointer"
      speed={0.5}
    >
      {children}
    </AsciiReveal>
  )
}

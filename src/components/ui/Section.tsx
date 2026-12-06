import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type SectionTone = 'ivory' | 'white' | 'mist' | 'sand' | 'navy' | 'navy-deep'

const tones: Record<SectionTone, string> = {
  ivory: 'bg-ivory',
  white: 'bg-white',
  mist: 'bg-mist',
  sand: 'bg-sand',
  navy: 'surface-dark bg-navy-900 text-navy-100',
  'navy-deep': 'surface-dark bg-navy-950 text-navy-100',
}

interface SectionProps {
  id?: string
  /** id of the heading that labels this section (for assistive technology). */
  labelledBy?: string
  tone?: SectionTone
  className?: string
  children: ReactNode
}

export function Section({ id, labelledBy, tone = 'ivory', className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('relative py-16 sm:py-24 lg:py-32', tones[tone], className)}
    >
      {children}
    </section>
  )
}

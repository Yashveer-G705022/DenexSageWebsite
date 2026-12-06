import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  as?: 'h1' | 'h2' | 'h3'
  id?: string
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  as: Heading = 'h2',
  id,
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'
  const dark = tone === 'dark'

  return (
    <div className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p
          className={cn(
            'eyebrow mb-5 flex items-center gap-3',
            centered && 'justify-center',
            dark ? 'text-gold-300' : 'text-gold-700',
          )}
        >
          <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
          {eyebrow}
          {centered && <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />}
        </p>
      )}
      <Heading id={id} className={cn('text-h2', dark ? 'text-white' : 'text-navy-950')}>
        {title}
      </Heading>
      {description && (
        <p className={cn('text-lead mt-5', dark ? 'text-navy-200' : 'text-body')}>{description}</p>
      )}
    </div>
  )
}

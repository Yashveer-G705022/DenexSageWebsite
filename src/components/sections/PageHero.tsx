import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArchFrame } from '@/components/ui/ArchFrame'
import { Container } from '@/components/ui/Container'
import { HeroBackdrop } from '@/components/ui/HeroBackdrop'
import type { ImageSpec } from '@/data/images'
import { cn } from '@/lib/cn'

export interface Crumb {
  label: string
  to?: string
}

interface PageHeroProps {
  eyebrow?: string
  title: string
  tagline?: string
  description?: ReactNode
  breadcrumbs: Crumb[]
  image?: ImageSpec
  actions?: ReactNode
  /** Background of the section that follows: draws the curved sheet transition. */
  next?: 'ivory' | 'white' | 'mist'
}

const nextColour = { ivory: 'bg-ivory', white: 'bg-white', mist: 'bg-mist' }

export function PageHero({
  eyebrow,
  title,
  tagline,
  description,
  breadcrumbs,
  image,
  actions,
  next = 'ivory',
}: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="surface-dark relative isolate overflow-hidden bg-navy-950 pt-32 pb-24 text-white sm:pt-36 lg:pt-44 lg:pb-32"
    >
      <HeroBackdrop />

      <Container className={cn('grid items-center gap-14', image && 'lg:grid-cols-12 lg:gap-10')}>
        <div className={cn(image ? 'lg:col-span-7' : 'max-w-3xl')}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-navy-300">
              {breadcrumbs.map((crumb, index) => {
                const last = index === breadcrumbs.length - 1
                return (
                  <li key={crumb.label} className="flex items-center gap-1">
                    {crumb.to && !last ? (
                      <Link to={crumb.to} className="rounded transition-colors hover:text-white">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current={last ? 'page' : undefined} className={last ? 'text-navy-100' : ''}>
                        {crumb.label}
                      </span>
                    )}
                    {!last && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 opacity-60" />}
                  </li>
                )
              })}
            </ol>
          </nav>

          {eyebrow && (
            <p className="eyebrow mt-9 flex items-center gap-3 text-gold-300">
              <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
              {eyebrow}
            </p>
          )}
          <h1 id="page-title" className={cn('text-h1 text-white', eyebrow ? 'mt-5' : 'mt-9')}>
            {title}
          </h1>
          {tagline && (
            <p className="mt-5 font-display text-xl font-semibold text-gold-300 sm:text-2xl">{tagline}</p>
          )}
          {description && <div className="text-lead mt-6 max-w-2xl space-y-4 text-navy-100">{description}</div>}
          {actions && <div className="mt-9 flex flex-wrap gap-4">{actions}</div>}
        </div>

        {image && (
          <div className="mx-auto w-full max-w-md pr-3 lg:col-span-5 lg:max-w-none lg:pr-0">
            <ArchFrame image={image} priority />
          </div>
        )}
      </Container>

      <div
        aria-hidden="true"
        className={cn('absolute inset-x-0 bottom-0 h-10 rounded-t-[2.5rem]', nextColour[next])}
      />
    </section>
  )
}

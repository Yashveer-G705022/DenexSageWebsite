import { Check } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SmartImage } from '@/components/ui/SmartImage'
import type { Programme } from '@/data/programmes'
import { cn } from '@/lib/cn'

interface ProgrammeFeatureProps {
  programme: Programme
  /** Place the photograph on the right on large screens. */
  reversed?: boolean
  /** Flagship treatment: dark panel with a full checklist. */
  featured?: boolean
}

export function ProgrammeFeature({ programme, reversed = false, featured = false }: ProgrammeFeatureProps) {
  const Icon = programme.icon

  return (
    <Reveal>
      <article
        aria-labelledby={`programme-${programme.slug}`}
        className={cn(
          'grid items-center gap-10 lg:grid-cols-12 lg:gap-16',
          featured && 'surface-dark rounded-[2rem] bg-navy-900 p-6 shadow-lift sm:p-10 lg:rounded-[2.75rem] lg:p-14',
        )}
      >
        <div className={cn('relative pr-3 pb-3 lg:col-span-5', reversed && 'lg:order-2')}>
          <div
            aria-hidden="true"
            className="absolute top-3 left-3 h-full w-full rounded-[2rem] border border-gold-400/50"
          />
          <SmartImage image={programme.image} className="relative rounded-[2rem] shadow-lift" />
          <span
            aria-hidden="true"
            className="absolute top-5 left-5 grid h-12 w-12 place-items-center rounded-2xl bg-white/95 font-display text-lg font-extrabold text-navy-900 shadow-card"
          >
            {programme.number}
          </span>
        </div>

        <div className="lg:col-span-7">
          <p
            className={cn(
              'eyebrow flex items-center gap-2.5',
              featured ? 'text-gold-300' : 'text-gold-700',
            )}
          >
            <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
            Programme {programme.number}
          </p>
          <h3
            id={`programme-${programme.slug}`}
            className={cn('text-h2 mt-4', featured ? 'text-white' : 'text-navy-950')}
          >
            {programme.name}
          </h3>
          <p
            className={cn(
              'mt-3 font-display text-lg font-semibold',
              featured ? 'text-gold-300' : 'text-navy-600',
            )}
          >
            {programme.tagline}
          </p>
          <p className={cn('mt-5 text-[1.05rem]', featured && 'text-navy-100')}>{programme.summary}</p>

          {featured ? (
            <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {programme.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-[0.95rem] text-navy-100">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-400 text-navy-950"
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {programme.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="rounded-full border border-navy-900/12 bg-navy-50 px-4 py-2 text-sm font-medium text-navy-800"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-9">
            <ButtonLink to={programme.path} variant={featured ? 'gold' : 'primary'}>
              Explore Programme
              <span className="sr-only"> — {programme.name}</span>
            </ButtonLink>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

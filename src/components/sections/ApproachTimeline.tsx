import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { approach } from '@/data/home'
import { cn } from '@/lib/cn'

interface ApproachTimelineProps {
  /** Overlap the dark section above with a rounded "sheet" edge. */
  sheet?: boolean
}

export function ApproachTimeline({ sheet = false }: ApproachTimelineProps) {
  return (
    <Section
      id="approach"
      tone="ivory"
      labelledBy="approach-heading"
      className={cn(sheet && 'z-10 -mt-12 rounded-t-[2.5rem] lg:-mt-16 lg:rounded-t-[3.5rem]')}
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <Reveal className="lg:col-span-7">
            <SectionHeading id="approach-heading" eyebrow={approach.eyebrow} title={approach.title} />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[1.05rem]">{approach.intro}</p>
          </Reveal>
        </div>

        <Reveal className="mt-12 lg:mt-16">
          <p className="eyebrow text-navy-700">{approach.lead}</p>
        </Reveal>

        <ol className="mt-8 lg:mt-10 lg:grid lg:grid-cols-5 lg:gap-6">
          {approach.steps.map((step, index) => {
            const Icon = step.icon
            const last = index === approach.steps.length - 1
            return (
              <li
                key={step.title}
                className={cn(
                  'relative pb-10 pl-[4.75rem] lg:pb-0 lg:pl-0',
                  // Vertical connector (mobile / tablet)
                  !last &&
                    "before:absolute before:top-14 before:bottom-0 before:left-[1.65rem] before:w-px before:bg-linear-to-b before:from-gold-400 before:to-navy-900/10 lg:before:hidden",
                  // Horizontal connector (desktop)
                  !last &&
                    'lg:after:absolute lg:after:top-[1.65rem] lg:after:left-[4.25rem] lg:after:h-px lg:after:w-[calc(100%-3.25rem)] lg:after:bg-linear-to-r lg:after:from-gold-400 lg:after:to-navy-900/10',
                )}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 grid h-[3.3rem] w-[3.3rem] place-items-center rounded-full bg-navy-900 font-display text-lg font-extrabold text-gold-300 shadow-card ring-8 ring-ivory lg:static"
                >
                  {index + 1}
                </span>
                <Reveal delay={index * 0.08} className="pt-3 lg:pt-0">
                  <Icon
                    aria-hidden="true"
                    className="mb-3 hidden h-5 w-5 text-navy-500 lg:mt-6 lg:block"
                    strokeWidth={1.75}
                  />
                  <h3 className="text-[1.08rem] leading-snug font-bold text-navy-950">{step.title}</h3>
                  <p className="mt-3 text-[0.93rem] leading-relaxed">{step.text}</p>
                </Reveal>
              </li>
            )
          })}
        </ol>

        <Reveal className="mt-14 lg:mt-20">
          <p className="mx-auto max-w-3xl rounded-3xl bg-navy-900 px-7 py-8 text-center font-display text-lg leading-snug font-semibold text-white sm:px-12 sm:text-xl">
            {approach.closing}
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}

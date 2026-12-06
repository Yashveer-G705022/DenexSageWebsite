import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { programmes, type ProgrammeSlug } from '@/data/programmes'

interface RelatedProgrammesProps {
  current: ProgrammeSlug
}

export function RelatedProgrammes({ current }: RelatedProgrammesProps) {
  const others = programmes.filter((programme) => programme.slug !== current)

  return (
    <Section tone="mist" labelledBy="related-heading">
      <Container>
        <Reveal>
          <SectionHeading id="related-heading" eyebrow="Continue Exploring" title="Our Other Programmes" />
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {others.map((programme, index) => (
            <li key={programme.slug}>
              <Reveal delay={index * 0.08} className="h-full">
                <Link
                  to={programme.path}
                  className="group/card flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-navy-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <SmartImage image={programme.image} />
                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <p className="eyebrow text-gold-700">Programme {programme.number}</p>
                    <h3 className="mt-3 text-xl font-bold text-navy-950 sm:text-2xl">{programme.name}</h3>
                    <p className="mt-2 font-display font-semibold text-navy-600">{programme.tagline}</p>
                    <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed">{programme.summary}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 group-hover/card:text-navy-950">
                      Explore Programme
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

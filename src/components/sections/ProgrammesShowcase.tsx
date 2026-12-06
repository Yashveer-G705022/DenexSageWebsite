import { Container } from '@/components/ui/Container'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { programmeCategories } from '@/data/home'
import { programmes } from '@/data/programmes'
import { AdditionalServices } from './AdditionalServices'
import { ProgrammeFeature } from './ProgrammeFeature'

export function ProgrammesShowcase() {
  return (
    <Section id="programmes" tone="white" labelledBy="programmes-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              id="programmes-heading"
              eyebrow="Our Programmes and Services"
              title="Programmes That Turn Potential into Capability"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {programmeCategories.map(({ title, text, icon }) => (
                <li key={title} className="rounded-2xl bg-navy-50 p-5 ring-1 ring-navy-100">
                  <IconBadge icon={icon} tone="solid" size="sm" />
                  <h3 className="mt-4 text-[0.98rem] font-bold text-navy-950">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed">{text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-16 space-y-14 lg:mt-24 lg:space-y-28">
          {programmes.map((programme, index) => (
            <ProgrammeFeature
              key={programme.slug}
              programme={programme}
              reversed={index % 2 === 1}
              featured={programme.slug === 'global-leadership-programme'}
            />
          ))}
        </div>

        <AdditionalServices className="mt-24 lg:mt-32" />
      </Container>
    </Section>
  )
}

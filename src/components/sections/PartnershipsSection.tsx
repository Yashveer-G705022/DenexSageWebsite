import { Landmark } from 'lucide-react'
import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { partnerships } from '@/data/experience'
import type { ImageSpec } from '@/data/images'
import { resolveImage } from '@/lib/resolveImage'

export function PartnershipsSection() {
  const { thakur, chinmaya } = partnerships

  return (
    <Section id="partnerships" tone="mist" labelledBy="partnerships-heading">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              id="partnerships-heading"
              eyebrow={partnerships.eyebrow}
              title={partnerships.title}
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[1.05rem]">{partnerships.intro}</p>
            <p className="mt-3 font-display font-semibold text-navy-900">{partnerships.lead}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid items-stretch gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-8">
          <li>
            <Reveal className="h-full">
              <PartnerCard name={thakur.name} image={thakur.image} logo={thakur.logo}>
                <p>{thakur.summary}</p>
                <ul className="mt-6 space-y-3">
                  {thakur.engagements.map((engagement) => (
                    <li
                      key={engagement}
                      className="flex items-center gap-4 rounded-2xl bg-navy-50 p-4 ring-1 ring-navy-100"
                    >
                      <IconBadge icon={Landmark} tone="solid" size="sm" />
                      <span className="font-semibold text-navy-950">{engagement}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-7 text-sm font-semibold text-navy-900">{thakur.scopeLead}:</p>
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {thakur.scope.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-gold-50 px-4 py-2 text-sm font-semibold text-gold-700 ring-1 ring-gold-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </PartnerCard>
            </Reveal>
          </li>

          <li>
            <Reveal delay={0.1} className="h-full">
              <PartnerCard name={chinmaya.name} image={chinmaya.image} logo={chinmaya.logo}>
                <p>{chinmaya.paragraphs[0]}</p>
                <div className="mt-6 rounded-2xl bg-gold-50 p-5 ring-1 ring-gold-200">
                  <p className="eyebrow text-gold-700">Initiative</p>
                  <p className="mt-3 font-display text-2xl font-bold text-navy-950">
                    {chinmaya.initiative.name}
                  </p>
                  <p className="mt-1 text-sm text-body">{chinmaya.initiative.description}</p>
                </div>
                <p className="mt-6">{chinmaya.paragraphs[1]}</p>
              </PartnerCard>
            </Reveal>
          </li>
        </ul>
      </Container>
    </Section>
  )
}

interface PartnerCardProps {
  name: string
  image: ImageSpec
  logo: ImageSpec
  children: ReactNode
}

/** Institution name is shown as text. An official logo appears only if its file has been added. */
function PartnerCard({ name, image, logo, children }: PartnerCardProps) {
  const logoUrl = resolveImage(logo.key)

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-navy-900/5">
      <div className="relative">
        <SmartImage image={image} />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-navy-950/90 via-navy-950/40 to-transparent"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-6 sm:p-8">
          <div>
            <p className="eyebrow text-gold-300">Institutional Partner</p>
            <h3 className="mt-3 font-display text-2xl leading-tight font-bold text-white sm:text-3xl">
              {name}
            </h3>
          </div>
          {logoUrl && (
            <img
              src={logoUrl}
              alt={logo.alt}
              className="h-12 w-auto max-w-[8rem] shrink-0 rounded-xl bg-white p-2 object-contain"
            />
          )}
        </div>
      </div>
      <div className="flex-1 p-6 text-[0.98rem] leading-relaxed sm:p-8">{children}</div>
    </article>
  )
}

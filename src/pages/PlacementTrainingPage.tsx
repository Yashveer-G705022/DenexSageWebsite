import { ArrowRight } from 'lucide-react'
import { Seo } from '@/components/layout/Seo'
import { CtaSection } from '@/components/sections/CtaSection'
import { GlanceCard } from '@/components/sections/GlanceCard'
import { PageHero } from '@/components/sections/PageHero'
import { ProgrammeHeroActions } from '@/components/sections/ProgrammeHeroActions'
import { RelatedProgrammes } from '@/components/sections/RelatedProgrammes'
import { Container } from '@/components/ui/Container'
import { IconBadge } from '@/components/ui/IconBadge'
import { GhostNumber } from '@/components/ui/GhostNumber'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { images } from '@/data/images'
import { placement } from '@/data/programmeDetails'
import { getProgramme } from '@/data/programmes'
import { pageMeta } from '@/data/seo'

export function PlacementTrainingPage() {
  const programme = getProgramme('placement-training')

  return (
    <>
      <Seo meta={pageMeta.placement} />

      <PageHero
        eyebrow={`Programme ${programme.number}`}
        title={programme.pageTitle}
        tagline={programme.tagline}
        description={<p>{placement.intro[0]}</p>}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Programmes', to: '/#programmes' },
          { label: programme.name },
        ]}
        image={programme.image}
        actions={
          <ProgrammeHeroActions
            enquiry={programme.enquiry}
            anchorTo="#key-areas"
            anchorLabel="Key Areas"
          />
        }
      />

      <Section tone="ivory" labelledBy="bridge-heading" className="pt-12 lg:pt-16">
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <SectionHeading
                  id="bridge-heading"
                  eyebrow="Career Readiness"
                  title="Bridging the Gap Between Academic Qualifications and Workplace Expectations"
                />
              </Reveal>
              <Reveal delay={0.08} className="mt-7">
                <p className="text-lead">{placement.intro[1]}</p>
              </Reveal>

              <Reveal delay={0.16} className="mt-10">
                <div
                  className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]"
                  role="group"
                  aria-label="From academic qualifications to workplace expectations through practical, structured training"
                >
                  <div className="rounded-2xl bg-white p-5 text-center shadow-card ring-1 ring-navy-900/8">
                    <p className="font-display text-lg font-bold text-navy-950">{placement.bridge.from}</p>
                  </div>
                  <div className="flex flex-col items-center gap-1 px-2 text-center">
                    <ArrowRight
                      aria-hidden="true"
                      className="h-5 w-5 rotate-90 text-gold-600 sm:rotate-0"
                    />
                    <p className="max-w-[11rem] text-xs font-bold tracking-widest text-gold-700 uppercase">
                      {placement.bridge.method}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-navy-900 p-5 text-center shadow-card">
                    <p className="font-display text-lg font-bold text-white">{placement.bridge.to}</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <Reveal delay={0.1}>
                <SmartImage image={images.placementInterview} className="rounded-[2rem] shadow-lift" />
              </Reveal>
              <Reveal delay={0.16}>
                <GlanceCard items={placement.glance} />
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="key-areas" tone="white" labelledBy="key-areas-heading">
        <Container>
          <Reveal>
            <SectionHeading
              id="key-areas-heading"
              eyebrow="Programme Focus"
              title="Key Areas Include"
              align="center"
            />
          </Reveal>

          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {placement.keyAreas.map((area, index) => (
              <li key={area.text}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <div className="group/card relative flex h-full flex-col rounded-3xl border border-navy-900/8 bg-ivory p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/60 hover:bg-white hover:shadow-lift">
                    <div className="flex items-start justify-between">
                      <IconBadge icon={area.icon} tone="solid" size="lg" />
                      <GhostNumber
                        value={String(index + 1).padStart(2, '0')}
                        className="text-4xl text-navy-100"
                      />
                    </div>
                    <p className="mt-7 font-display text-lg leading-snug font-bold text-navy-950">
                      {area.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="navy-deep" labelledBy="practice-heading">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-6">
              <SmartImage image={images.placementGroupDiscussion} className="rounded-[2rem] shadow-lift" />
            </Reveal>
            <div className="lg:col-span-6">
              <Reveal>
                <SectionHeading
                  id="practice-heading"
                  tone="dark"
                  eyebrow="Practice and Feedback"
                  title="Preparedness, Confidence and Clarity"
                />
              </Reveal>
              <Reveal delay={0.08} className="mt-7">
                <p className="text-lead text-navy-100">{placement.closing}</p>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <RelatedProgrammes current="placement-training" />
      <CtaSection tone="mist" />
    </>
  )
}

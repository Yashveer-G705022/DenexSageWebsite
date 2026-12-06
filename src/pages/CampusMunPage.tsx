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
import { campusMun } from '@/data/programmeDetails'
import { getProgramme } from '@/data/programmes'
import { pageMeta } from '@/data/seo'

const outcomePills = ['Leadership', 'Decision-making', 'Collaborative problem-solving']

export function CampusMunPage() {
  const programme = getProgramme('campus-mun-immersion')
  const lifecycle = programme.tagline
    .split('.')
    .map((word) => word.trim())
    .filter(Boolean)

  return (
    <>
      <Seo meta={pageMeta.campusMun} />

      <PageHero
        eyebrow={`Programme ${programme.number}`}
        title={programme.pageTitle}
        tagline={programme.tagline}
        description={<p>{campusMun.intro[0]}</p>}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Programmes', to: '/#programmes' },
          { label: programme.name },
        ]}
        image={programme.image}
        actions={
          <ProgrammeHeroActions
            enquiry={programme.enquiry}
            anchorTo="#services"
            anchorLabel="Our Services"
          />
        }
      />

      <Section tone="ivory" labelledBy="overview-heading" className="pt-12 lg:pt-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <SectionHeading
                  id="overview-heading"
                  eyebrow="Programme Overview"
                  title="The Complete Conference Lifecycle"
                />
              </Reveal>
              <Reveal delay={0.08} className="mt-7">
                <p className="text-lead">{campusMun.intro[1]}</p>
              </Reveal>
              <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {lifecycle.map((word, index) => (
                  <li key={word}>
                    <Reveal delay={index * 0.07} className="h-full">
                      <div className="h-full rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy-900/8">
                        <span className="font-display text-xs font-bold tracking-widest text-gold-700">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <p className="mt-3 font-display text-lg font-bold text-navy-950">{word}.</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
            <Reveal delay={0.1} className="lg:col-span-5">
              <GlanceCard items={campusMun.glance} />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section id="services" tone="white" labelledBy="services-heading">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <SectionHeading
                    id="services-heading"
                    eyebrow="What We Deliver"
                    title={campusMun.servicesLead}
                  />
                </Reveal>
                <Reveal delay={0.1} className="mt-10">
                  <SmartImage image={images.campusMunTraining} className="rounded-[2rem] shadow-card" />
                </Reveal>
              </div>
            </div>

            <ol className="lg:col-span-7">
              {campusMun.services.map((service, index) => (
                <li key={service.title} className="border-b border-navy-900/10 first:border-t">
                  <Reveal delay={index * 0.04}>
                    <div className="group/row flex gap-5 py-7 sm:gap-7 sm:py-8">
                      <GhostNumber
                        value={String(index + 1).padStart(2, '0')}
                        className="w-12 shrink-0 text-4xl text-navy-100 transition-colors duration-300 group-hover/row:text-gold-300 sm:w-16 sm:text-5xl"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-3.5">
                          <IconBadge icon={service.icon} tone="light" size="sm" />
                          <h3 className="text-h3 text-navy-950">{service.title}</h3>
                        </div>
                        <p className="mt-4 text-[1.02rem] leading-relaxed">{service.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="navy-deep" labelledBy="outcome-heading">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionHeading
                  id="outcome-heading"
                  tone="dark"
                  eyebrow="The Outcome"
                  title="What the Programme Enables"
                />
              </Reveal>
              <Reveal delay={0.08} className="mt-7">
                <p className="text-lead text-navy-100">{campusMun.outcome}</p>
              </Reveal>
              <Reveal delay={0.16} className="mt-9">
                <p className="eyebrow mb-4 text-gold-300">Practical exposure to</p>
                <ul className="flex flex-wrap gap-2.5">
                  {outcomePills.map((pill) => (
                    <li
                      key={pill}
                      className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white"
                    >
                      {pill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="lg:col-span-6">
              <SmartImage image={images.campusMunSecretariat} className="rounded-[2rem] shadow-lift" />
            </Reveal>
          </div>
        </Container>
      </Section>

      <RelatedProgrammes current="campus-mun-immersion" />
      <CtaSection tone="mist" />
    </>
  )
}

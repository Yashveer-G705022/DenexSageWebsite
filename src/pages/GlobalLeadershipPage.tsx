import { Check, Quote } from 'lucide-react'
import { Seo } from '@/components/layout/Seo'
import { CtaSection } from '@/components/sections/CtaSection'
import { GlanceCard } from '@/components/sections/GlanceCard'
import { PageHero } from '@/components/sections/PageHero'
import { ProgrammeHeroActions } from '@/components/sections/ProgrammeHeroActions'
import { RelatedProgrammes } from '@/components/sections/RelatedProgrammes'
import { Container } from '@/components/ui/Container'
import { IconBadge } from '@/components/ui/IconBadge'
import { GhostNumber } from '@/components/ui/GhostNumber'
import { LogoMark } from '@/components/ui/Logo'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { images } from '@/data/images'
import { glp } from '@/data/programmeDetails'
import { getProgramme } from '@/data/programmes'
import { pageMeta } from '@/data/seo'

export function GlobalLeadershipPage() {
  const programme = getProgramme('global-leadership-programme')

  return (
    <>
      <Seo meta={pageMeta.glp} />

      <PageHero
        eyebrow={`Programme ${programme.number}`}
        title={programme.pageTitle}
        tagline={programme.tagline}
        description={<p>{glp.intro}</p>}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Programmes', to: '/#programmes' },
          { label: 'Global Leadership Programme' },
        ]}
        image={programme.image}
        actions={
          <ProgrammeHeroActions
            enquiry={programme.enquiry}
            anchorTo="#dimensions"
            anchorLabel="Programme Structure"
          />
        }
      />

      <Section id="dimensions" tone="ivory" labelledBy="dimensions-heading" className="pt-12 lg:pt-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <Reveal className="lg:col-span-7">
              <SectionHeading
                id="dimensions-heading"
                eyebrow="Programme Structure"
                title="The Programme Integrates Three Essential Dimensions of Development"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <GlanceCard items={glp.glance} />
            </Reveal>
          </div>

          <ol className="mt-16 grid gap-6 lg:grid-cols-3">
            {glp.dimensions.map((dimension, index) => (
              <li key={dimension.id} id={dimension.id}>
                <Reveal delay={index * 0.08} className="h-full">
                  <article className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-8 shadow-card ring-1 ring-navy-900/5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-gold-400 to-gold-200"
                    />
                    <div className="flex items-start justify-between">
                      <IconBadge icon={dimension.icon} tone="solid" size="lg" />
                      <GhostNumber value={dimension.number} className="text-5xl text-navy-100" />
                    </div>
                    <h3 className="text-h3 mt-8 text-navy-950">{dimension.title}</h3>
                    <p className="mt-4 leading-relaxed">{dimension.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="white" labelledBy="approach-heading">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-6">
              <div className="relative pr-3 pb-3">
                <div
                  aria-hidden="true"
                  className="absolute top-3 left-3 h-full w-full rounded-[2rem] border border-gold-400/50"
                />
                <SmartImage image={images.glpPublicSpeaking} className="relative rounded-[2rem] shadow-lift" />
              </div>
            </Reveal>
            <div className="lg:col-span-6">
              <Reveal>
                <SectionHeading
                  id="approach-heading"
                  eyebrow="Learning Methodology"
                  title={glp.approach.title}
                />
              </Reveal>
              <Reveal delay={0.08} className="mt-7">
                <p className="text-lead">{glp.approach.text}</p>
              </Reveal>
              <ol className="mt-9 grid gap-3 sm:grid-cols-2">
                {glp.approach.steps.map((step, index) => (
                  <li key={step}>
                    <Reveal delay={0.1 + index * 0.06} className="h-full">
                      <div className="flex h-full items-center gap-4 rounded-2xl bg-navy-50 p-4 ring-1 ring-navy-100">
                        <span
                          aria-hidden="true"
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-900 font-display text-sm font-bold text-gold-300"
                        >
                          {index + 1}
                        </span>
                        <span className="font-semibold text-navy-950">{step}</span>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="navy-deep" labelledBy="assessment-heading" className="overflow-hidden">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionHeading
                  id="assessment-heading"
                  tone="dark"
                  eyebrow="Individualised Assessment"
                  title={glp.assessment.title}
                />
              </Reveal>
              <Reveal delay={0.08} className="mt-7 space-y-5 text-[1.05rem] text-navy-100">
                {glp.assessment.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rotate-2 rounded-[2.25rem] bg-gold-400/15"
                />
                <div className="relative rounded-[2rem] bg-white p-7 shadow-lift sm:p-9">
                  <div className="flex items-center gap-3.5 border-b border-navy-900/10 pb-5">
                    <LogoMark className="h-11 w-11 shrink-0" />
                    <div>
                      <p className="font-display text-lg leading-tight font-bold text-navy-950">
                        Student Development Report
                      </p>
                      <p className="text-sm text-body">Global Leadership Programme</p>
                    </div>
                  </div>

                  <p className="eyebrow mt-6 text-gold-700">The report documents</p>
                  <ul className="mt-4 space-y-3">
                    {glp.assessment.reportContains.map((item) => (
                      <li key={item} className="flex items-center gap-3.5 font-medium text-navy-950">
                        <span
                          aria-hidden="true"
                          className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-300"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-navy-900/10 pt-5">
                    <p className="text-sm text-body">A meaningful overview of the development journey for</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {glp.assessment.audiences.map((audience) => (
                        <li
                          key={audience}
                          className="rounded-full bg-navy-50 px-3.5 py-1.5 text-sm font-semibold text-navy-800 ring-1 ring-navy-100"
                        >
                          {audience}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" labelledBy="outcomes-heading">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <SectionHeading
                    id="outcomes-heading"
                    eyebrow="Impact"
                    title={glp.outcomes.title}
                    description={glp.outcomes.lead}
                  />
                </Reveal>
                <Reveal delay={0.1} className="mt-10">
                  <SmartImage image={images.glpGlobalAwareness} className="rounded-[2rem] shadow-card" />
                </Reveal>
              </div>
            </div>

            <ul className="grid gap-4 lg:col-span-7">
              {glp.outcomes.items.map((item, index) => (
                <li key={item}>
                  <Reveal delay={index * 0.05}>
                    <div className="flex items-start gap-5 rounded-2xl bg-white p-6 shadow-card ring-1 ring-navy-900/5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-400 text-navy-950"
                      >
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </span>
                      <p className="text-[1.02rem] font-medium text-navy-950">{item}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <Reveal className="mt-16 lg:mt-24">
            <figure className="surface-dark relative overflow-hidden rounded-[2rem] bg-navy-900 px-7 py-12 text-center shadow-lift sm:px-14 sm:py-16">
              <Quote
                aria-hidden="true"
                className="mx-auto h-9 w-9 text-gold-400/70"
                strokeWidth={1.5}
              />
              <blockquote className="mx-auto mt-6 max-w-3xl font-display text-xl leading-snug font-semibold text-white sm:text-2xl lg:text-[1.7rem]">
                {glp.closing}
              </blockquote>
            </figure>
          </Reveal>
        </Container>
      </Section>

      <RelatedProgrammes current="global-leadership-programme" />
      <CtaSection tone="mist" />
    </>
  )
}

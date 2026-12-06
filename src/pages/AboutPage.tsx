import { Compass, Lightbulb, MessagesSquare, Quote, Telescope, Users } from 'lucide-react'
import { Seo } from '@/components/layout/Seo'
import { AboutVisual } from '@/components/sections/AboutIntro'
import { AdditionalServices } from '@/components/sections/AdditionalServices'
import { ApproachTimeline } from '@/components/sections/ApproachTimeline'
import { CtaSection } from '@/components/sections/CtaSection'
import { FocusAreas } from '@/components/sections/FocusAreas'
import { PageHero } from '@/components/sections/PageHero'
import { VisionMission } from '@/components/sections/VisionMission'
import { Container } from '@/components/ui/Container'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { about, intro } from '@/data/home'
import { pageMeta } from '@/data/seo'
import { siteConfig } from '@/data/site'

const capabilities = [
  { label: 'Communication', icon: MessagesSquare },
  { label: 'Critical thinking', icon: Lightbulb },
  { label: 'Collaboration', icon: Users },
  { label: 'Awareness', icon: Telescope },
  { label: 'Leadership', icon: Compass },
]

export function AboutPage() {
  return (
    <>
      <Seo meta={pageMeta.about} />

      <PageHero
        eyebrow="About Us"
        title="About DenexSage Leadership"
        tagline={siteConfig.motto}
        description={<p>{intro.paragraphs[0]}</p>}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <Section tone="ivory" labelledBy="story-heading" className="pt-12 lg:pt-16">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionHeading id="story-heading" eyebrow={about.eyebrow} title={about.title} />
              </Reveal>
              <Reveal delay={0.08} className="mt-8 space-y-5 text-[1.05rem]">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Reveal>
            </div>
            <Reveal delay={0.1} className="lg:col-span-6">
              <AboutVisual showMotto={false} />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="navy-deep" labelledBy="philosophy-heading" className="py-20 sm:py-24 lg:py-28">
        <Container>
          <Reveal>
            <figure className="mx-auto max-w-4xl text-center">
              <Quote aria-hidden="true" className="mx-auto h-10 w-10 text-gold-400/70" strokeWidth={1.5} />
              <h2 id="philosophy-heading" className="eyebrow mt-6 text-gold-300">
                Our Philosophy
              </h2>
              <blockquote className="mt-6 font-display text-2xl leading-snug font-semibold text-white sm:text-3xl lg:text-[2.1rem]">
                {about.philosophy}
              </blockquote>
            </figure>
          </Reveal>
        </Container>
      </Section>

      <Section tone="white" labelledBy="belief-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                id="belief-heading"
                eyebrow="Our Belief"
                title="Education Must Extend Beyond Textbooks and Examinations"
              />
            </Reveal>
            <div className="lg:col-span-7">
              <Reveal delay={0.08} className="space-y-5 text-[1.05rem]">
                <p>{intro.paragraphs[2]}</p>
                <p className="border-l-2 border-gold-400 pl-5 font-medium text-navy-900">{intro.closing}</p>
              </Reveal>
              <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {capabilities.map(({ label, icon }, index) => (
                  <li key={label}>
                    <Reveal delay={index * 0.06} className="h-full">
                      <div className="flex h-full flex-col items-center gap-3 rounded-2xl bg-navy-50 p-4 text-center ring-1 ring-navy-100">
                        <IconBadge icon={icon} tone="solid" size="sm" />
                        <span className="text-sm leading-tight font-semibold text-navy-900">{label}</span>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <VisionMission showAchieve flushTop={false} />

      <Section tone="white" labelledBy="expertise-heading" className="pt-16 lg:pt-24">
        <Container>
          <h2 id="expertise-heading" className="sr-only">
            Areas of expertise
          </h2>
          <FocusAreas />
        </Container>
      </Section>

      <ApproachTimeline />

      <Section tone="white" labelledBy="services-heading">
        <Container>
          <h2 id="services-heading" className="sr-only">
            Training and development services
          </h2>
          <AdditionalServices />
        </Container>
      </Section>

      <CtaSection tone="white" />
    </>
  )
}

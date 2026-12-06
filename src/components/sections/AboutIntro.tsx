import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { intro } from '@/data/home'
import { images } from '@/data/images'
import { siteConfig } from '@/data/site'
import { FocusAreas } from './FocusAreas'

export function AboutIntro() {
  return (
    <Section id="about" tone="ivory" labelledBy="about-heading" className="pt-24 sm:pt-28 lg:pt-36">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading id="about-heading" eyebrow={intro.eyebrow} title={intro.title} />
            </Reveal>
            <Reveal delay={0.08} className="mt-8 space-y-5 text-[1.05rem]">
              {intro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="border-l-2 border-gold-400 pl-5 font-medium text-navy-900">{intro.closing}</p>
            </Reveal>
            <Reveal delay={0.16} className="mt-10">
              <ButtonLink to="/about" variant="outline">
                Learn More About Us
              </ButtonLink>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6">
            <AboutVisual />
          </Reveal>
        </div>

        <FocusAreas className="mt-24 lg:mt-32" />
      </Container>
    </Section>
  )
}

export function AboutVisual({ showMotto = true }: { showMotto?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-md pb-12 lg:mr-0 lg:ml-auto lg:max-w-lg">
      <div
        aria-hidden="true"
        className="absolute -top-4 -right-4 h-3/4 w-3/4 rounded-[2.5rem] bg-gold-100/70"
      />
      <SmartImage image={images.aboutWorkshop} className="relative rounded-[2rem] shadow-lift" />
      <SmartImage
        image={images.aboutDiscussion}
        className="absolute bottom-0 -left-4 w-[42%] rounded-3xl border-[5px] border-ivory shadow-lift sm:-left-10"
      />
      {showMotto && (
        <div className="absolute right-2 bottom-2 max-w-[13.5rem] rounded-2xl bg-navy-900 p-5 text-white shadow-lift sm:-right-6">
          <p className="font-display text-[0.95rem] leading-snug font-semibold">{siteConfig.motto}</p>
        </div>
      )}
    </div>
  )
}

import { Landmark } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { experience } from '@/data/experience'
import { images } from '@/data/images'

interface ExperienceSectionProps {
  /** "page" adds photographs and leaves the closing line to the page hero (Experience page). */
  variant?: 'home' | 'page'
}

export function ExperienceSection({ variant = 'home' }: ExperienceSectionProps) {
  const isPage = variant === 'page'

  return (
    <Section id="experience" tone="white" labelledBy="experience-heading">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionHeading
                  id="experience-heading"
                  eyebrow="Our Management Team"
                  title={experience.title}
                />
              </Reveal>
              <Reveal delay={0.08} className="mt-7">
                <p className="text-[1.05rem]">{experience.intro[0]}</p>
              </Reveal>

              <Reveal delay={0.16} className="mt-10">
                <div className="surface-dark relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white shadow-lift">
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gold-400/15 blur-2xl"
                  />
                  <p className="relative bg-linear-to-br from-gold-200 to-gold-400 bg-clip-text font-display text-7xl leading-none font-extrabold tracking-tighter text-transparent">
                    {experience.cumulative.value}
                  </p>
                  <p className="relative mt-3 font-display text-lg font-bold text-white">
                    {experience.cumulative.label}
                  </p>
                  <p className="relative mt-2 text-[0.95rem] leading-relaxed text-navy-200">
                    {experience.cumulative.text}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[1.05rem]">{experience.intro[1]}</p>
            </Reveal>

            <ol className="mt-8 border-t border-navy-900/10">
              {experience.conferences.map((conference, index) => (
                <li key={conference.name} className="border-b border-navy-900/10">
                  <Reveal delay={index * 0.05}>
                    <div className="group/row flex items-center gap-5 py-5 sm:gap-7 sm:py-6">
                      <span
                        aria-hidden="true"
                        className="w-8 font-display text-sm font-bold tracking-widest text-gold-700 tabular-nums"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[1.1rem] leading-snug font-bold text-navy-950 sm:text-xl">
                          {conference.name}
                        </h3>
                        {conference.note && (
                          <p className="mt-1 text-sm text-body">{conference.note}</p>
                        )}
                      </div>
                      <Landmark
                        aria-hidden="true"
                        className="hidden h-5 w-5 shrink-0 text-navy-300 transition-colors duration-300 group-hover/row:text-gold-500 sm:block"
                        strokeWidth={1.6}
                      />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal className="mt-5">
              <p className="text-sm text-body italic">{experience.attribution}</p>
            </Reveal>

            <Reveal className="mt-12">
              <p className="text-[1.05rem]">{experience.learningsLead}:</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {experience.learnings.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-gold-50 px-4 py-2 text-sm font-semibold text-gold-700 ring-1 ring-gold-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            {!isPage && (
              <Reveal className="mt-10">
                <p className="border-l-2 border-gold-400 pl-5 font-medium text-navy-900">
                  {experience.closing}
                </p>
              </Reveal>
            )}
          </div>
        </div>

        {isPage && (
          <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:mt-28 lg:gap-8">
            <Reveal>
              <SmartImage image={images.experienceHall} className="rounded-[2rem] shadow-card" />
            </Reveal>
            <Reveal delay={0.1}>
              <SmartImage image={images.experienceDebate} className="rounded-[2rem] shadow-card" />
            </Reveal>
          </div>
        )}
      </Container>
    </Section>
  )
}

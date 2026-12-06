import { Eye, Target } from 'lucide-react'
import { ArchLines } from '@/components/ui/ArchLines'
import { Container } from '@/components/ui/Container'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { visionMission } from '@/data/home'

interface VisionMissionProps {
  /** Show the "how we achieve this" paragraph and its three pillars (About page). */
  showAchieve?: boolean
  /** Remove the top padding when it directly follows another ivory section. */
  flushTop?: boolean
}

export function VisionMission({ showAchieve = false, flushTop = true }: VisionMissionProps) {
  return (
    <Section
      id="vision-mission"
      tone="ivory"
      labelledBy="vision-heading"
      className={flushTop ? 'pt-0 lg:pt-0' : undefined}
    >
      <Container>
        <Reveal>
          <div className="surface-dark relative isolate overflow-hidden rounded-[2rem] bg-navy-900 p-8 text-white shadow-lift sm:p-12 lg:rounded-[2.75rem] lg:p-16">
            <ArchLines className="absolute -top-10 -right-24 -z-10 h-[140%] text-white/[0.06]" />
            <h2 id="vision-heading" className="sr-only">
              Our Vision and Mission
            </h2>

            <div className="grid gap-12 lg:grid-cols-2 lg:gap-0">
              <div className="lg:pr-14">
                <IconBadge icon={Eye} tone="dark" size="lg" />
                <h3 className="eyebrow mt-7 text-gold-300">{visionMission.vision.title}</h3>
                <p className="mt-5 font-display text-xl leading-snug font-semibold text-white sm:text-2xl">
                  {visionMission.vision.text}
                </p>
              </div>
              <div className="border-t border-white/10 pt-12 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14">
                <IconBadge icon={Target} tone="dark" size="lg" />
                <h3 className="eyebrow mt-7 text-gold-300">{visionMission.mission.title}</h3>
                <p className="mt-5 font-display text-xl leading-snug font-semibold text-white sm:text-2xl">
                  {visionMission.mission.text}
                </p>
              </div>
            </div>

            {showAchieve && (
              <div className="mt-12 border-t border-white/10 pt-10">
                <p className="max-w-3xl text-[1.05rem] text-navy-100">{visionMission.achieve}</p>
                <ul className="mt-7 grid gap-4 sm:grid-cols-3">
                  {visionMission.pillars.map(({ title, icon }) => (
                    <li
                      key={title}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <IconBadge icon={icon} tone="dark" size="sm" />
                      <span className="text-[0.95rem] font-semibold text-white">{title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

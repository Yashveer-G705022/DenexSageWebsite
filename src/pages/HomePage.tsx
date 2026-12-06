import { AboutIntro } from '@/components/sections/AboutIntro'
import { ApproachTimeline } from '@/components/sections/ApproachTimeline'
import { CtaSection } from '@/components/sections/CtaSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { Hero } from '@/components/sections/Hero'
import { NepSection } from '@/components/sections/NepSection'
import { PartnershipsSection } from '@/components/sections/PartnershipsSection'
import { ProgrammesShowcase } from '@/components/sections/ProgrammesShowcase'
import { StatsStrip } from '@/components/sections/StatsStrip'
import { VisionMission } from '@/components/sections/VisionMission'
import { WhyChoose } from '@/components/sections/WhyChoose'
import { Seo } from '@/components/layout/Seo'
import { pageMeta } from '@/data/seo'

export function HomePage() {
  return (
    <>
      <Seo meta={pageMeta.home} />
      <Hero />
      <StatsStrip />
      <AboutIntro />
      <VisionMission />
      <ProgrammesShowcase />
      <WhyChoose />
      <ApproachTimeline sheet />
      <ExperienceSection />
      <PartnershipsSection />
      <NepSection />
      <CtaSection tone="ivory" />
    </>
  )
}

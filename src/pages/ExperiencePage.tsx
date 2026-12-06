import { Seo } from '@/components/layout/Seo'
import { CtaSection } from '@/components/sections/CtaSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { PageHero } from '@/components/sections/PageHero'
import { PartnershipsSection } from '@/components/sections/PartnershipsSection'
import { ButtonLink } from '@/components/ui/Button'
import { experience } from '@/data/experience'
import { pageMeta } from '@/data/seo'

export function ExperiencePage() {
  return (
    <>
      <Seo meta={pageMeta.experience} />

      <PageHero
        eyebrow="Track Record"
        title="Our Experience and Institutional Partnerships"
        description={<p>{experience.closing}</p>}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Experience and Partnerships' }]}
        actions={
          <>
            <ButtonLink to="#experience" variant="gold" size="lg" arrow={false}>
              Our Experience
            </ButtonLink>
            <ButtonLink to="#partnerships" variant="outline-light" size="lg" arrow={false}>
              Institutional Partnerships
            </ButtonLink>
          </>
        }
        next="white"
      />

      <ExperienceSection variant="page" />
      <PartnershipsSection />
      <CtaSection tone="mist" />
    </>
  )
}

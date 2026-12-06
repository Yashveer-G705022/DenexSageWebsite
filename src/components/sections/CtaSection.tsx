import { ArchLines } from '@/components/ui/ArchLines'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SmartImage } from '@/components/ui/SmartImage'
import { finalCta } from '@/data/home'
import { images } from '@/data/images'

const topColour = {
  ivory: 'var(--color-ivory)',
  white: '#ffffff',
  mist: 'var(--color-mist)',
  sand: 'var(--color-sand)',
}

interface CtaSectionProps {
  /** Background of the section above, so the card can straddle into the footer. */
  tone?: keyof typeof topColour
  title?: string
  text?: string
  button?: string
  to?: string
}

export function CtaSection({
  tone = 'ivory',
  title = finalCta.title,
  text = finalCta.text,
  button = finalCta.button,
  to = '/contact',
}: CtaSectionProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      style={{
        background: `linear-gradient(to bottom, ${topColour[tone]} 50%, var(--color-navy-950) 50%)`,
      }}
    >
      <Container>
        <Reveal>
          <div className="surface-dark relative isolate overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-16 text-center shadow-lift sm:rounded-[2.75rem] sm:px-14 sm:py-20 lg:py-24">
            <div aria-hidden="true" className="absolute inset-0 -z-20 opacity-40">
              <SmartImage image={images.ctaBackdrop} fill />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-br from-navy-900/92 via-navy-900/85 to-navy-700/75"
            />
            <ArchLines className="absolute -bottom-6 left-1/2 -z-10 h-[140%] -translate-x-1/2 text-white/[0.06]" />

            <div className="mx-auto max-w-3xl">
              <p className="eyebrow flex items-center justify-center gap-3 text-gold-300">
                <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
                Partner With Us
                <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
              </p>
              <h2 id="cta-heading" className="text-h2 mt-6 text-white">
                {title}
              </h2>
              <p className="text-lead mt-6 text-navy-100">{text}</p>
              <div className="mt-10">
                <ButtonLink to={to} variant="gold" size="lg">
                  {button}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

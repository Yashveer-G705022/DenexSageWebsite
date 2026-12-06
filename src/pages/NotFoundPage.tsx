import { Seo } from '@/components/layout/Seo'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { HeroBackdrop } from '@/components/ui/HeroBackdrop'
import { pageMeta } from '@/data/seo'

export function NotFoundPage() {
  return (
    <>
      <Seo meta={pageMeta.notFound} noIndex />
      <section
        aria-labelledby="not-found-heading"
        className="surface-dark relative isolate flex min-h-[78vh] items-center overflow-hidden bg-navy-950 pt-32 pb-24 text-white"
      >
        <HeroBackdrop />
        <Container className="text-center">
          <p className="font-display text-8xl leading-none font-extrabold tracking-tighter text-gold-300 sm:text-9xl">
            404
          </p>
          <h1 id="not-found-heading" className="text-h2 mt-6 text-white">
            Page not found
          </h1>
          <p className="text-lead mx-auto mt-5 max-w-lg text-navy-100">
            The page you are looking for may have moved or no longer exists.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/" variant="gold" size="lg">
              Back to Home
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline-light" size="lg" arrow={false}>
              Contact Us
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}

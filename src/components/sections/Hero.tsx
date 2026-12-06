import { motion } from 'framer-motion'
import { Globe, Mic, Sparkles } from 'lucide-react'
import { ArchFrame } from '@/components/ui/ArchFrame'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { HeroBackdrop } from '@/components/ui/HeroBackdrop'
import { SmartImage } from '@/components/ui/SmartImage'
import { images } from '@/data/images'
import { partnerCta } from '@/data/navigation'
import { cn } from '@/lib/cn'

const ease = [0.22, 1, 0.36, 1] as const

function rise(delay: number) {
  return {
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  }
}

const pillars = [
  { label: 'Public Speaking', icon: Mic },
  { label: 'Leadership Development', icon: Sparkles },
  { label: 'Geopolitical Awareness', icon: Globe },
]

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="surface-dark relative isolate overflow-hidden bg-navy-950 pt-32 pb-32 text-white sm:pt-36 lg:pt-40 lg:pb-36"
    >
      <HeroBackdrop />

      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <motion.p
            {...rise(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-2 pr-4 pl-3 text-xs font-semibold tracking-wide text-navy-100 backdrop-blur"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold-400" />
            Youth Development &amp; Educational Training
          </motion.p>

          <motion.h1 {...rise(0.1)} id="hero-heading" className="text-display mt-7 text-white">
            Beyond Academics.{' '}
            <span className="block bg-linear-to-r from-gold-200 via-gold-300 to-gold-400 bg-clip-text text-transparent">
              Towards Leadership.
            </span>
          </motion.h1>

          <motion.p {...rise(0.22)} className="text-lead mt-7 max-w-xl text-navy-100">
            Empowering young minds through public speaking, leadership development, experiential
            learning and institutional training programmes.
          </motion.p>

          <motion.div {...rise(0.34)} className="mt-10 flex flex-wrap gap-4">
            <ButtonLink to="/#programmes" variant="gold" size="lg">
              Explore Our Programmes
            </ButtonLink>
            <ButtonLink to={partnerCta.to} variant="outline-light" size="lg" arrow={false}>
              {partnerCta.label}
            </ButtonLink>
          </motion.div>

          <motion.div {...rise(0.46)} className="mt-12">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {pillars.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-2.5 text-sm font-medium text-navy-100">
                  <Icon aria-hidden="true" className="h-4 w-4 text-gold-300" strokeWidth={1.9} />
                  {label}
                </li>
              ))}
            </ul>
            <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/10 pt-6 text-sm text-navy-300">
              <span className="eyebrow text-[0.68rem] text-gold-300">Institutional engagements</span>
              <span>Thakur Education Group</span>
              <span aria-hidden="true" className="text-gold-400">
                •
              </span>
              <span>Chinmaya Vidyalaya, Boisar Tarapur</span>
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
          className="lg:col-span-5"
        >
          <HeroVisual />
        </motion.div>
      </Container>
    </section>
  )
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[25rem] pr-3 pb-10 lg:mr-0 lg:ml-auto lg:max-w-[28rem] lg:pr-0">
      <ArchFrame image={images.heroCommittee} priority />

      <SmartImage
        image={images.heroSpeaker}
        priority
        className="absolute bottom-0 -left-3 w-[38%] rounded-3xl border-[5px] border-navy-950 shadow-lift sm:-left-8"
      />

      <FloatingStat
        value="10+"
        label="Years of collective team experience"
        className="top-16 -right-1 sm:-right-6"
      />
      <FloatingStat
        value="5-Month"
        label="Global Leadership Programme"
        className="right-0 bottom-20 sm:-right-4"
      />
    </div>
  )
}

function FloatingStat({ value, label, className }: { value: string; label: string; className?: string }) {
  return (
    <div
      className={cn(
        'absolute rounded-2xl border border-white/15 bg-navy-900/80 px-4 py-3.5 shadow-lift backdrop-blur-md sm:px-5 sm:py-4',
        className,
      )}
    >
      <p className="font-display text-2xl leading-none font-extrabold text-gold-300 sm:text-3xl">{value}</p>
      <p className="mt-1.5 max-w-[9.5rem] text-xs leading-snug text-navy-100">{label}</p>
    </div>
  )
}

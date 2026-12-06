import { Quote } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArchFrame } from '@/components/ui/ArchFrame'
import { nep } from '@/data/home'
import { images } from '@/data/images'

export function NepSection() {
  return (
    <Section id="nep-2020" tone="ivory" labelledBy="nep-heading" className="overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-dots-dark absolute inset-0 opacity-50"
        style={{
          maskImage: 'radial-gradient(60% 60% at 90% 10%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(60% 60% at 90% 10%, black, transparent)',
        }}
      />
      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading id="nep-heading" eyebrow={nep.eyebrow} title={nep.title} />
            </Reveal>
            <Reveal delay={0.08} className="mt-8 space-y-5 text-[1.05rem]">
              {nep.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
            <Reveal delay={0.16} className="mt-9">
              <figure className="rounded-3xl bg-navy-900 p-7 sm:p-9">
                <Quote aria-hidden="true" className="mb-4 h-7 w-7 text-gold-400/70" strokeWidth={1.5} />
                <blockquote className="font-display text-lg leading-snug font-semibold text-white sm:text-xl">
                  {nep.closing}
                </blockquote>
              </figure>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="mx-auto w-full max-w-sm pr-3 lg:max-w-none lg:pr-0">
              <ArchFrame image={images.nepLearning} />
            </div>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-5 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {nep.pillars.map((pillar, index) => (
            <li key={pillar.title}>
              <Reveal delay={(index % 3) * 0.08} className="h-full">
                <div className="flex h-full gap-5 rounded-3xl border border-navy-900/8 bg-white p-6 shadow-card">
                  <IconBadge icon={pillar.icon} tone="gold" size="md" />
                  <div>
                    <h3 className="text-[1.05rem] font-bold text-navy-950">{pillar.title}</h3>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed">{pillar.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10">
          <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-body italic">
            {nep.disclaimer}
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}

import { Container } from '@/components/ui/Container'
import { GhostNumber } from '@/components/ui/GhostNumber'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { whyChoose } from '@/data/home'
import { cn } from '@/lib/cn'

/** Bento layout: 12 columns on desktop, 2 on tablet, 1 on mobile. */
const spans = [
  'md:col-span-2 lg:col-span-5',
  'md:col-span-2 lg:col-span-7',
  'lg:col-span-4',
  'lg:col-span-4',
  'md:col-span-2 lg:col-span-4',
  'lg:col-span-6',
  'lg:col-span-6',
]

export function WhyChoose() {
  return (
    <Section
      id="why-choose"
      tone="navy-deep"
      labelledBy="why-heading"
      className="overflow-hidden pb-32 lg:pb-44"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(50% 40% at 100% 0%, rgb(49 80 155 / 0.35), transparent 70%), radial-gradient(40% 40% at 0% 100%, rgb(210 170 78 / 0.1), transparent 70%)',
        }}
      />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            id="why-heading"
            tone="dark"
            eyebrow="Our Strengths"
            title="Why Choose DenexSage Leadership?"
          />
        </Reveal>

        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-12">
          {whyChoose.map((item, index) => (
            <li key={item.title} className={cn('list-none', spans[index])}>
              <Reveal delay={(index % 3) * 0.08} className="h-full">
                <article className="group/card relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-gold-300/40 hover:bg-white/[0.07] sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    {index === 0 ? (
                      <p
                        aria-hidden="true"
                        className="bg-linear-to-br from-gold-200 to-gold-400 bg-clip-text font-display text-7xl leading-none font-extrabold tracking-tighter text-transparent sm:text-8xl"
                      >
                        10+
                      </p>
                    ) : (
                      <IconBadge icon={item.icon} tone="dark" size="lg" />
                    )}
                    <GhostNumber
                      value={String(index + 1).padStart(2, '0')}
                      className="text-sm tracking-widest text-white/30"
                    />
                  </div>
                  <h3 className="mt-7 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-navy-200">{item.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { stats } from '@/data/home'

/** Facts here come straight from Content.txt (10+ years, 6 areas, 3 programmes, five-month GLP). */
export function StatsStrip() {
  return (
    <section aria-label="DenexSage Leadership at a glance" className="relative z-20 -mt-20 sm:-mt-24">
      <Container>
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-8 rounded-[2rem] bg-white p-7 shadow-lift ring-1 ring-navy-900/5 sm:p-9 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-navy-900/10">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5 lg:px-8 lg:first:pl-2 lg:last:pr-2">
                <dt className="text-sm leading-snug font-medium text-body">{stat.label}</dt>
                <dd className="order-first font-display text-4xl leading-none font-extrabold tracking-tight text-navy-900 sm:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  )
}

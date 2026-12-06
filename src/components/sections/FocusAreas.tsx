import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { focusAreas } from '@/data/home'

interface FocusAreasProps {
  className?: string
}

export function FocusAreas({ className }: FocusAreasProps) {
  return (
    <div className={className}>
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="text-h3 text-navy-950">Our Areas of Expertise</h3>
          <p className="max-w-md text-[0.95rem] text-body">
            Six connected capabilities that prepare students for an evolving world.
          </p>
        </div>
      </Reveal>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {focusAreas.map((area, index) => (
          <li key={area.id}>
            <Reveal delay={(index % 3) * 0.08} className="h-full">
              <Link
                to={area.to}
                className="group/card flex h-full gap-5 rounded-3xl border border-navy-900/8 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/60 hover:shadow-lift sm:flex-col sm:gap-0 sm:p-7"
              >
                <IconBadge icon={area.icon} tone="light" size="lg" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <h4 className="text-[1.1rem] font-bold text-navy-950 sm:mt-6 sm:text-[1.15rem]">{area.title}</h4>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed sm:mt-2">{area.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 transition-colors group-hover/card:text-navy-950 sm:mt-6">
                    Learn more
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  )
}

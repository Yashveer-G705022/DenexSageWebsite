import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { additionalServices } from '@/data/home'

interface AdditionalServicesProps {
  className?: string
}

/** The two "other service categories" from Content.txt. */
export function AdditionalServices({ className }: AdditionalServicesProps) {
  return (
    <div className={className}>
      <Reveal>
        <h3 className="text-h3 text-navy-950">Other Training and Development Services</h3>
      </Reveal>
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {additionalServices.map((service, index) => (
          <li key={service.id} id={service.id} className="scroll-mt-28">
            <Reveal delay={index * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-3xl border border-navy-900/8 bg-sand/60 p-7 sm:p-9">
                <IconBadge icon={service.icon} tone="gold" size="lg" />
                <h4 className="mt-6 text-xl font-bold text-navy-950">{service.title}</h4>
                <p className="mt-3 text-[0.98rem] leading-relaxed">{service.text}</p>
                <Link
                  to={`/contact?enquiry=${service.enquiry}`}
                  className="group/link mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-navy-800 hover:text-navy-950"
                >
                  Enquire about this service
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </Link>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  )
}

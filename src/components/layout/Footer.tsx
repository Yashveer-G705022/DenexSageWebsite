import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ArchLines } from '@/components/ui/ArchLines'
import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/ui/Logo'
import { ContactValue, SocialLinks } from '@/components/ui/SocialLinks'
import { footerProgrammeLinks, footerQuickLinks } from '@/data/navigation'
import { siteConfig } from '@/data/site'

const linkClass = 'inline-block py-1 text-[0.95rem] text-navy-200 transition-colors hover:text-white'
const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="surface-dark relative overflow-hidden bg-navy-950 pt-20 text-navy-200">
      <ArchLines className="absolute -right-24 -bottom-16 hidden h-[110%] text-white/[0.04] lg:block" />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block rounded-xl">
              <Logo tone="light" />
            </Link>
            <p className="mt-7 font-display text-xl font-semibold text-white">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-navy-300">
              {siteConfig.description}
            </p>
            <div className="mt-8">
              <p className="eyebrow mb-4 text-gold-300">Follow Us</p>
              <SocialLinks />
            </div>
          </div>

          <nav aria-label="Footer quick links" className="lg:col-span-2 lg:col-start-7">
            <h2 className="eyebrow mb-5 text-gold-300">Quick Links</h2>
            <ul>
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer programmes" className="lg:col-span-2">
            <h2 className="eyebrow mb-5 text-gold-300">Programmes</h2>
            <ul>
              {footerProgrammeLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="eyebrow mb-5 text-gold-300">Contact</h2>
            <ul className="space-y-4 text-[0.95rem]">
              <li className="flex items-start gap-3">
                <Mail aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold-300" />
                <span>
                  <span className="sr-only">Email: </span>
                  <ContactValue type="email" value={siteConfig.contact.email} className="break-all" />
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold-300" />
                <span>
                  <span className="sr-only">Phone: </span>
                  <ContactValue type="phone" value={siteConfig.contact.phone} />
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold-300" />
                <span>
                  <span className="sr-only">Address: </span>
                  <ContactValue type="address" value={siteConfig.contact.address} />
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-white/10 py-8 text-sm text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => {
              const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
              window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
            }}
            className="group/top inline-flex items-center gap-2 self-start font-semibold text-navy-100 transition-colors hover:text-white sm:self-auto"
          >
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 transition-colors group-hover/top:border-gold-300 group-hover/top:bg-gold-300 group-hover/top:text-navy-950">
              <ArrowUp aria-hidden="true" className="h-4 w-4" />
            </span>
          </button>
        </div>
      </Container>
    </footer>
  )
}

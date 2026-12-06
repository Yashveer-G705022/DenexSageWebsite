import { Mail, MapPin, Phone, Share2, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Seo } from '@/components/layout/Seo'
import { PageHero } from '@/components/sections/PageHero'
import { Container } from '@/components/ui/Container'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ContactValue, SocialLinks } from '@/components/ui/SocialLinks'
import { contactCopy } from '@/data/home'
import { pageMeta } from '@/data/seo'
import { siteConfig } from '@/data/site'

export function ContactPage() {
  return (
    <>
      <Seo meta={pageMeta.contact} />

      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        description={
          <>
            {contactCopy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </>
        }
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <Section tone="ivory" labelledBy="contact-heading" className="pt-12 pb-24 lg:pt-16 lg:pb-32">
        <Container>
          <Reveal>
            <SectionHeading
              id="contact-heading"
              eyebrow="Reach Us"
              title={contactCopy.connect}
              align="center"
            />
          </Reveal>

          <ul className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
            <ContactCard icon={Mail} label="Email">
              <ContactValue type="email" value={siteConfig.contact.email} className="break-all" />
            </ContactCard>
            <ContactCard icon={Phone} label="Phone" delay={0.06}>
              <ContactValue type="phone" value={siteConfig.contact.phone} />
            </ContactCard>
            <ContactCard icon={MapPin} label="Address" delay={0.12}>
              <ContactValue type="address" value={siteConfig.contact.address} />
            </ContactCard>
            <ContactCard icon={Share2} label="Social Media" delay={0.18}>
              <SocialLinks tone="light" className="mt-2" />
              {siteConfig.social.every((social) => !social.href) && (
                <span className="mt-3 block text-sm italic opacity-70">To be updated</span>
              )}
            </ContactCard>
          </ul>
        </Container>
      </Section>
    </>
  )
}

interface ContactCardProps {
  icon: LucideIcon
  label: string
  delay?: number
  children: ReactNode
}

function ContactCard({ icon, label, delay = 0, children }: ContactCardProps) {
  return (
    <li>
      <Reveal delay={delay} className="h-full">
        <div className="flex h-full items-start gap-5 rounded-2xl bg-white p-6 shadow-card ring-1 ring-navy-900/5">
          <IconBadge icon={icon} tone="solid" size="md" />
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-widest text-navy-500 uppercase">{label}</p>
            <div className="mt-1 font-medium text-navy-950">{children}</div>
          </div>
        </div>
      </Reveal>
    </li>
  )
}

import { cn } from '@/lib/cn'
import { siteConfig, type SocialId } from '@/data/site'
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from './BrandIcons'

const socialIcons: Record<SocialId, typeof InstagramIcon> = {
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
  facebook: FacebookIcon,
}

interface SocialLinksProps {
  className?: string
  /** "dark" = for dark backgrounds (footer). */
  tone?: 'light' | 'dark'
}

const base =
  'grid h-11 w-11 place-items-center rounded-full border transition-colors duration-300 [&>svg]:h-5 [&>svg]:w-5'

/**
 * Social placeholders. Entries without an href in siteConfig render as inert, clearly-labelled
 * placeholders, so no fake URLs are ever linked.
 */
export function SocialLinks({ className, tone = 'dark' }: SocialLinksProps) {
  const dark = tone === 'dark'

  return (
    <ul className={cn('flex flex-wrap gap-3', className)}>
      {siteConfig.social.map((social) => {
        const Icon = socialIcons[social.id]
        const live = social.href.length > 0

        return (
          <li key={social.id}>
            {live ? (
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on ${social.label} (opens in a new tab)`}
                className={cn(
                  base,
                  dark
                    ? 'border-white/20 text-white hover:border-gold-300 hover:bg-gold-300 hover:text-navy-950'
                    : 'border-navy-900/15 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white',
                )}
              >
                <Icon />
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${social.label} link to be added`}
                title={`${social.label}: link to be added`}
                className={cn(
                  base,
                  'cursor-not-allowed border-dashed opacity-60',
                  dark ? 'border-white/30 text-white' : 'border-navy-900/30 text-navy-900',
                )}
              >
                <Icon />
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

interface ContactValueProps {
  type: 'email' | 'phone' | 'address'
  value: string
  className?: string
}

/** Shows a contact detail, or a "To be updated" placeholder while the value is empty. */
export function ContactValue({ type, value, className }: ContactValueProps) {
  if (!value) {
    return <span className={cn('italic opacity-70', className)}>To be updated</span>
  }
  if (type === 'email') {
    return (
      <a href={`mailto:${value}`} className={cn('hover:underline', className)}>
        {value}
      </a>
    )
  }
  if (type === 'phone') {
    return (
      <a href={`tel:${value.replace(/[^\d+]/g, '')}`} className={cn('hover:underline', className)}>
        {value}
      </a>
    )
  }
  return <span className={className}>{value}</span>
}

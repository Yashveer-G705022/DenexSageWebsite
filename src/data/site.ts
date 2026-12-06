export type SocialId = 'instagram' | 'linkedin' | 'youtube' | 'facebook'

export interface SocialLink {
  id: SocialId
  label: string
  /** Full profile URL. Empty string = not yet provided (shown as a placeholder). */
  href: string
}

export interface SiteConfig {
  name: string
  shortName: string
  tagline: string
  motto: string
  description: string
  siteUrl: string
  contact: { email: string; phone: string; address: string }
  social: SocialLink[]
}

export const siteConfig: SiteConfig = {
  name: 'DenexSage Leadership',
  shortName: 'DenexSage',
  tagline: 'Beyond Academics. Towards Leadership.',
  motto: 'Developing Confidence. Cultivating Leadership. Creating Impact.',
  description:
    'DenexSage Leadership is a youth development and educational training organisation dedicated to preparing students for the challenges and opportunities of an evolving world.',
  /** Set VITE_SITE_URL in .env for absolute canonical URLs. */
  siteUrl: (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, ''),

  /**
   * CONTACT DETAILS - TO BE UPDATED.
   * Leave a value empty to show a "To be updated" placeholder on the site.
   */
  contact: {
    email: '',
    phone: '',
    address: '',
  },

  /**
   * SOCIAL LINKS - TO BE UPDATED.
   * Add the full profile URL (https://...) to turn a placeholder into a live link.
   */
  social: [
    { id: 'instagram', label: 'Instagram', href: '' },
    { id: 'linkedin', label: 'LinkedIn', href: '' },
    { id: 'youtube', label: 'YouTube', href: '' },
    { id: 'facebook', label: 'Facebook', href: '' },
  ],
}

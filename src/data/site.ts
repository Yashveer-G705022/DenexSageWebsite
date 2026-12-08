export interface SiteConfig {
  name: string
  shortName: string
  tagline: string
  motto: string
  description: string
  siteUrl: string
  contact: { email: string; phone: string; address: string }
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

  contact: {
    email: 'info@denexsage.in',
    phone: '+91 9321049658',
    address: '413-E, Vasant Wadi, Office No. 27, Kalbadevi, Marine Lines, Mumbai- 400002, Maharashtra, India',
  },
}

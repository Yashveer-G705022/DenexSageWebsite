import type { LucideIcon } from 'lucide-react'
import { programmes } from './programmes'

export interface NavChild {
  label: string
  to: string
  tagline: string
  icon: LucideIcon
}

export interface NavItem {
  label: string
  to: string
  children?: NavChild[]
  isActive: (pathname: string, hash: string) => boolean
}

export const primaryNav: NavItem[] = [
  {
    label: 'Home',
    to: '/',
    isActive: (pathname) => pathname === '/',
  },
  {
    label: 'About Us',
    to: '/about',
    isActive: (pathname) => pathname === '/about',
  },
  {
    label: 'Our Programmes',
    to: '/#programmes',
    children: programmes.map((programme) => ({
      label: programme.name,
      to: programme.path,
      tagline: programme.tagline,
      icon: programme.icon,
    })),
    isActive: (pathname) => pathname.startsWith('/programmes/'),
  },
  {
    label: 'Our Experience',
    to: '/experience',
    isActive: (pathname, hash) => pathname === '/experience' && hash !== '#partnerships',
  },
  {
    label: 'Institutional Partnerships',
    to: '/experience#partnerships',
    isActive: (pathname, hash) => pathname === '/experience' && hash === '#partnerships',
  },
  {
    label: 'Contact Us',
    to: '/contact',
    isActive: (pathname) => pathname === '/contact',
  },
]

export const partnerCta = {
  label: 'Partner With Us',
  to: '/contact?enquiry=partnership',
}

export const footerQuickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Experience', to: '/experience' },
  { label: 'Institutional Partnerships', to: '/experience#partnerships' },
  { label: 'Contact Us', to: '/contact' },
]

export const footerProgrammeLinks = programmes.map((programme) => ({
  label: programme.name,
  to: programme.path,
}))

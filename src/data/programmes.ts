import { Briefcase, Globe, Landmark, type LucideIcon } from 'lucide-react'
import { images, type ImageSpec } from './images'

export type ProgrammeSlug =
  | 'campus-mun-immersion'
  | 'global-leadership-programme'
  | 'placement-training'

export interface Programme {
  slug: ProgrammeSlug
  path: string
  number: string
  /** Short name used on cards, navigation and footer. */
  name: string
  /** Full heading used on the programme page. */
  pageTitle: string
  tagline: string
  summary: string
  highlights: string[]
  icon: LucideIcon
  image: ImageSpec
  /** Value pre-selected in the contact form's "Nature of Enquiry". */
  enquiry: string
}

export const programmes: Programme[] = [
  {
    slug: 'campus-mun-immersion',
    path: '/programmes/campus-mun-immersion',
    number: '01',
    name: 'Campus MUN Immersion Programme',
    pageTitle: 'Campus MUN Immersion Programme',
    tagline: 'Conceptualise. Train. Organise. Execute.',
    summary:
      'An end-to-end Model United Nations implementation programme for educational institutions, covering conference conceptualisation, delegate training, secretariat development, logistical coordination and complete conference execution.',
    highlights: [
      'Conference conceptualisation',
      'Delegate training',
      'Secretariat development',
      'Logistical coordination',
      'Complete conference execution',
    ],
    icon: Landmark,
    image: images.programmeCampusMun,
    enquiry: 'campus-mun',
  },
  {
    slug: 'global-leadership-programme',
    path: '/programmes/global-leadership-programme',
    number: '02',
    name: 'Global Leadership Programme (GLP)',
    pageTitle: 'Global Leadership Programme (GLP)',
    tagline: 'Confidence. Awareness. Communication. Leadership.',
    summary:
      'A structured five-month student development programme integrating public speaking, personality development and geopolitical awareness.',
    highlights: [
      'Five-month structured programme',
      'Public speaking and communication',
      'Personality and leadership development',
      'Geopolitical awareness and global perspectives',
      'Personalised student attention',
      'Individual student assessment',
      'Comprehensive student development reports',
    ],
    icon: Globe,
    image: images.programmeGlp,
    enquiry: 'glp',
  },
  {
    slug: 'placement-training',
    path: '/programmes/placement-training',
    number: '03',
    name: 'Placement Training',
    pageTitle: 'Placement Training and Career Readiness',
    tagline: 'Preparing Students for Professional Opportunities.',
    summary:
      'A structured training initiative designed to improve students’ employability and professional readiness through interview preparation, group discussions, resume development, corporate etiquette and communication skills.',
    highlights: [
      'Interview preparation',
      'Group discussions',
      'Resume development',
      'Corporate etiquette',
      'Communication skills',
    ],
    icon: Briefcase,
    image: images.programmePlacement,
    enquiry: 'placement-training',
  },
]

export function getProgramme(slug: ProgrammeSlug): Programme {
  const programme = programmes.find((item) => item.slug === slug)
  if (!programme) throw new Error(`Unknown programme: ${slug}`)
  return programme
}

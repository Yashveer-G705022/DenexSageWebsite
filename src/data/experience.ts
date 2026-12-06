import { images, type ImageSpec } from './images'

/* Source of truth: Content.txt ("Experience That Drives Execution", "Our Institutional Partnerships"). */

export const experience = {
  eyebrow: 'Experience That Drives Execution',
  title: 'Experience That Drives Execution',
  intro: [
    'The management team at DenexSage Leadership brings extensive practical exposure to the field of Model United Nations, student engagement, public speaking and educational programme management.',
    'Our collective experience includes involvement in the organisation and execution of prominent conferences and institutional initiatives, including:',
  ],
  cumulative: {
    value: '10+',
    label: 'Years of cumulative experience',
    text: 'Our management team’s cumulative experience spans public speaking, Model United Nations conferences, student engagement and institutional training.',
  },
  /** Names are listed as provided in Content.txt. */
  conferences: [
    { name: 'MIT MUN, Pune', note: '' },
    { name: 'Narmada MUN, Pune', note: '' },
    { name: 'Indrayani MUN, Pune', note: 'Associated with Ness Wadia College of Commerce' },
    {
      name: 'New Delhi Institutional Model United Nations (NDMUN)',
      note: 'An initiative dating back to 2021',
    },
    { name: 'Thakur International School Model United Nations (TISMUN)', note: '' },
    { name: 'Thakur Public School Model United Nations (TPS MUN)', note: '' },
  ],
  attribution:
    'These conferences reflect the collective experience and involvement of our management team.',
  learnings: [
    'Conference administration',
    'Committee management',
    'Delegate training',
    'Institutional coordination',
    'Large-scale student engagement',
  ],
  learningsLead: 'These experiences have contributed to our understanding of',
  closing:
    'We bring this practical experience into our institutional partnerships, ensuring that our programmes are informed by real-world execution and a thorough understanding of student development initiatives.',
}

export interface Partner {
  id: string
  name: string
  location?: string
  image: ImageSpec
  logo: ImageSpec
}

export const partnerships = {
  eyebrow: 'Our Institutional Partnerships',
  title: 'Collaborations Built on Shared Educational Values',
  intro:
    'We value collaborations with educational institutions that share our commitment to holistic student development, experiential learning and leadership education.',
  lead: 'Our institutional engagements include:',

  thakur: {
    id: 'thakur-education-group',
    name: 'Thakur Education Group',
    image: images.partnershipThakur,
    logo: images.logoThakur,
    summary:
      'DenexSage Leadership has collaborated with institutions under the Thakur Education Group for the organisation and management of two Model United Nations conferences:',
    engagements: [
      'Thakur International School Model United Nations 2026 (TISMUN)',
      'Thakur Public School Model United Nations 2026 (TPS MUN)',
    ],
    scopeLead: 'These engagements involved',
    scope: [
      'Conference planning',
      'Student preparation',
      'Programme coordination',
      'Conference execution',
    ],
  },

  chinmaya: {
    id: 'chinmaya-vidyalaya-boisar-tarapur',
    name: 'Chinmaya Vidyalaya, Boisar Tarapur',
    image: images.partnershipChinmaya,
    logo: images.logoChinmaya,
    paragraphs: [
      'DenexSage Leadership is associated with Chinmaya Vidyalaya, Boisar Tarapur, for the implementation of the Super Speakers Club, a student development initiative focused on strengthening public speaking, communication and confidence among young learners.',
      'The programme is designed to provide students with structured learning opportunities, interactive activities and practical speaking experience.',
    ],
    initiative: {
      name: 'Super Speakers Club',
      description: 'Student communication and public speaking development initiative',
    },
  },
}

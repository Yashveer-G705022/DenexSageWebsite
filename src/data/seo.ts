/** Per-page SEO. Kept free of runtime-only APIs so build tooling can import it too. */
export interface PageMeta {
  path: string
  title: string
  description: string
}

export const pageMeta = {
  home: {
    path: '/',
    title: 'DenexSage Leadership | Beyond Academics. Towards Leadership.',
    description:
      'Youth development and educational training in public speaking, leadership, Model United Nations conferences, geopolitical awareness and placement training.',
  },
  about: {
    path: '/about',
    title: 'About Us | DenexSage Leadership',
    description:
      'Our vision, mission and philosophy: bridging academic learning and the practical skills essential for personal, professional and leadership development.',
  },
  campusMun: {
    path: '/programmes/campus-mun-immersion',
    title: 'Campus MUN Immersion Programme | DenexSage Leadership',
    description:
      'An end-to-end Model United Nations programme for schools: conference conceptualisation, delegate training, secretariat development, logistics and execution.',
  },
  glp: {
    path: '/programmes/global-leadership-programme',
    title: 'Global Leadership Programme (GLP) | DenexSage Leadership',
    description:
      'A structured five-month programme integrating public speaking, personality and leadership development and geopolitical awareness, with individual student reports.',
  },
  placement: {
    path: '/programmes/placement-training',
    title: 'Placement Training and Career Readiness | DenexSage Leadership',
    description:
      'Interview preparation, group discussions, resume development, corporate etiquette and communication skills to prepare students for professional opportunities.',
  },
  experience: {
    path: '/experience',
    title: 'Experience and Institutional Partnerships | DenexSage Leadership',
    description:
      'Our management team’s Model UN conference experience and institutional partnerships with Thakur Education Group and Chinmaya Vidyalaya, Boisar Tarapur.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Us | DenexSage Leadership',
    description:
      'Get in touch to explore institutional partnerships, programme implementation and student development initiatives for your school or college.',
  },
  notFound: {
    path: '/404',
    title: 'Page Not Found | DenexSage Leadership',
    description: 'The page you are looking for could not be found.',
  },
} as const satisfies Record<string, PageMeta>

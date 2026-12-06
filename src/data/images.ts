/**
 * IMAGE MANIFEST
 * ---------------------------------------------------------------------------
 * Every photograph on the website is declared here with a descriptive file name.
 * To add a photo, save it as:
 *
 *     src/assets/images/<key>.jpg     (.jpeg, .png, .webp, .avif and .svg also work)
 *
 * e.g. src/assets/images/hero/hero-mun-committee-session.jpg
 *
 * The site picks it up automatically (no code change needed). Until a file exists,
 * a branded placeholder is shown; in development it prints the expected file name,
 * recommended size and a short brief so you know exactly what to source.
 *
 * priority: 1 = needed for launch, 2 = recommended, 3 = optional
 * Tip: export photos as optimised JPG/WebP (under ~300 KB each) for fast loading.
 * ---------------------------------------------------------------------------
 */

export interface ImageSpec {
  /** Path inside src/assets/images, without the file extension. */
  readonly key: string
  readonly alt: string
  /** CSS aspect-ratio value used to reserve space and avoid layout shift. */
  readonly ratio: string
  /** Recommended export size. */
  readonly size: string
  readonly priority: 1 | 2 | 3
  /** What to shoot or source. */
  readonly brief: string
}

export const images = {
  // ------------------------------------------------------------------ Home hero
  heroCommittee: {
    key: 'hero/hero-mun-committee-session',
    alt: 'Students in formal attire taking part in a Model United Nations committee session',
    ratio: '4 / 5',
    size: '1600 x 2000 px (portrait)',
    priority: 1,
    brief:
      'Portrait photo of school or college students in formal wear in a MUN committee room: country placards on desks, one delegate speaking. A real conference photograph is strongly preferred.',
  },
  heroSpeaker: {
    key: 'hero/hero-student-speaker',
    alt: 'A student delivering a confident speech at a podium',
    ratio: '1 / 1',
    size: '1000 x 1000 px (square)',
    priority: 1,
    brief:
      'Square close-up of a student speaking at a podium or microphone during a school event or workshop.',
  },

  // ------------------------------------------------------------------ About
  aboutWorkshop: {
    key: 'about/about-leadership-workshop',
    alt: 'Students taking part in an interactive leadership workshop',
    ratio: '4 / 5',
    size: '1200 x 1500 px (portrait)',
    priority: 1,
    brief:
      'Students in a facilitated leadership or communication workshop: group activity, a trainer guiding the room, engaged faces.',
  },
  aboutDiscussion: {
    key: 'about/about-group-discussion',
    alt: 'Students engaged in a group discussion',
    ratio: '1 / 1',
    size: '800 x 800 px (square)',
    priority: 2,
    brief: 'Small group of students in discussion, seated in a circle or around a table, mid-conversation.',
  },

  // ------------------------------------------------------------------ Programme cards and page heroes
  programmeCampusMun: {
    key: 'programmes/programme-campus-mun-immersion',
    alt: 'Delegates in a school Model United Nations conference hall during a committee session',
    ratio: '4 / 3',
    size: '1600 x 1200 px',
    priority: 1,
    brief:
      'Wide shot of a school MUN conference in session: delegates seated with placards, chairperson and dais visible.',
  },
  programmeGlp: {
    key: 'programmes/programme-global-leadership',
    alt: 'Students practising public speaking in a Global Leadership Programme session',
    ratio: '4 / 3',
    size: '1600 x 1200 px',
    priority: 1,
    brief:
      'Classroom or hall workshop: a student presenting to peers while a facilitator gives feedback. Warm, focused, not overly staged.',
  },
  programmePlacement: {
    key: 'programmes/programme-placement-training',
    alt: 'Students in a placement training session practising professional communication',
    ratio: '4 / 3',
    size: '1600 x 1200 px',
    priority: 1,
    brief:
      'Older students (college level) in smart attire during a mock interview or group-discussion practice session.',
  },

  // ------------------------------------------------------------------ Campus MUN page
  campusMunTraining: {
    key: 'campus-mun/campus-mun-delegate-training',
    alt: 'Delegates practising research and speeches in a Model United Nations training session',
    ratio: '3 / 2',
    size: '1500 x 1000 px',
    priority: 2,
    brief:
      'Students with laptops, notebooks and country briefs in a delegate training workshop, with a trainer addressing the group.',
  },
  campusMunSecretariat: {
    key: 'campus-mun/campus-mun-organising-committee',
    alt: 'A student secretariat and organising committee preparing for a conference',
    ratio: '3 / 2',
    size: '1500 x 1000 px',
    priority: 2,
    brief:
      'Student organising committee or secretariat team planning together: around a table, lanyards, conference materials visible.',
  },

  // ------------------------------------------------------------------ Global Leadership Programme page
  glpPublicSpeaking: {
    key: 'glp/glp-public-speaking-session',
    alt: 'A student speaking to peers during a public speaking session',
    ratio: '3 / 2',
    size: '1500 x 1000 px',
    priority: 2,
    brief: 'Student mid-speech in front of classmates; audience attentive in the foreground.',
  },
  glpGlobalAwareness: {
    key: 'glp/glp-global-awareness-discussion',
    alt: 'Students discussing international affairs and current events',
    ratio: '3 / 2',
    size: '1500 x 1000 px',
    priority: 3,
    brief:
      'Students discussing world affairs: a world map, newspapers or a presentation on global issues in the background.',
  },

  // ------------------------------------------------------------------ Placement training page
  placementInterview: {
    key: 'placement/placement-mock-interview',
    alt: 'A student taking part in a mock interview with a trainer',
    ratio: '3 / 2',
    size: '1500 x 1000 px',
    priority: 2,
    brief: 'Mock interview in progress: a student in formal wear facing an interviewer/trainer across a table.',
  },
  placementGroupDiscussion: {
    key: 'placement/placement-group-discussion',
    alt: 'Students taking part in a group discussion exercise',
    ratio: '3 / 2',
    size: '1500 x 1000 px',
    priority: 3,
    brief: 'Group discussion practice with 6-8 students seated in a semi-circle, one speaking.',
  },

  // ------------------------------------------------------------------ Experience
  experienceHall: {
    key: 'experience/experience-conference-hall',
    alt: 'A large Model United Nations conference hall filled with delegates',
    ratio: '3 / 2',
    size: '1800 x 1200 px',
    priority: 2,
    brief:
      'Wide, impressive shot of a large MUN plenary or committee hall with many delegates: shows scale and formality.',
  },
  experienceDebate: {
    key: 'experience/experience-committee-debate',
    alt: 'Delegates debating in a Model United Nations committee',
    ratio: '3 / 2',
    size: '1800 x 1200 px',
    priority: 3,
    brief: 'Delegates raising placards or speaking during moderated caucus; shows committee energy.',
  },

  // ------------------------------------------------------------------ Institutional partnerships
  partnershipThakur: {
    key: 'partnerships/partnership-thakur-mun-2026',
    alt: 'Students at the Thakur Model United Nations 2026 conferences',
    ratio: '16 / 9',
    size: '1600 x 900 px',
    priority: 2,
    brief:
      'Photograph from TISMUN / TPS MUN 2026 (use your own conference photos, with the institution\'s consent for publication).',
  },
  partnershipChinmaya: {
    key: 'partnerships/partnership-chinmaya-super-speakers-club',
    alt: 'Students at the Super Speakers Club at Chinmaya Vidyalaya, Boisar Tarapur',
    ratio: '16 / 9',
    size: '1600 x 900 px',
    priority: 2,
    brief:
      'Photograph from a Super Speakers Club session (use your own photos, with the institution\'s consent for publication).',
  },
  logoThakur: {
    key: 'partnerships/logo-thakur-education-group',
    alt: 'Thakur Education Group logo',
    ratio: '3 / 1',
    size: 'PNG/SVG with transparent background',
    priority: 3,
    brief:
      'OPTIONAL. Official logo only, and only with the institution\'s written permission. If this file is absent, the institution name is shown as text.',
  },
  logoChinmaya: {
    key: 'partnerships/logo-chinmaya-vidyalaya-boisar-tarapur',
    alt: 'Chinmaya Vidyalaya, Boisar Tarapur logo',
    ratio: '3 / 1',
    size: 'PNG/SVG with transparent background',
    priority: 3,
    brief:
      'OPTIONAL. Official logo only, and only with the institution\'s written permission. If this file is absent, the institution name is shown as text.',
  },

  // ------------------------------------------------------------------ NEP 2020
  nepLearning: {
    key: 'nep/nep-experiential-learning',
    alt: 'Students collaborating on a hands-on learning activity',
    ratio: '4 / 5',
    size: '1200 x 1500 px (portrait)',
    priority: 2,
    brief:
      'Students collaborating on a practical, hands-on classroom or project activity: experiential, multidisciplinary learning.',
  },

  // ------------------------------------------------------------------ Call to action
  ctaBackdrop: {
    key: 'cta/cta-students-leadership',
    alt: 'Students at a leadership and Model United Nations event',
    ratio: '16 / 9',
    size: '2000 x 1125 px',
    priority: 2,
    brief:
      'Wide, atmospheric event shot (darker tones work best; a navy overlay is applied automatically).',
  },
} as const satisfies Record<string, ImageSpec>

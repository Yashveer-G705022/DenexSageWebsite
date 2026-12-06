import {
  FileUser,
  Gavel,
  Globe,
  Handshake,
  Lightbulb,
  MessagesSquare,
  Mic,
  Presentation,
  Sparkles,
  Target,
  Truck,
  UserRoundCheck,
  Users,
  type LucideIcon,
} from 'lucide-react'

/* Source of truth: Content.txt (Programme 1, 2 and 3). */

export interface GlanceItem {
  label: string
  value: string
}

/* ------------------------------------------------------------ Campus MUN */
export const campusMun = {
  intro: [
    'The Campus MUN Immersion Programme is an end-to-end Model United Nations implementation initiative designed for educational institutions seeking to establish and host their own MUN conferences.',
    'DenexSage Leadership takes responsibility for the complete conference lifecycle, transforming the concept into a professionally managed educational experience.',
  ],
  servicesLead: 'Our Services Include',
  services: [
    {
      title: 'Conference Conceptualisation',
      text: 'Designing the conference structure, committees, agendas and operational framework.',
      icon: Lightbulb,
    },
    {
      title: 'Delegate Training',
      text: 'Preparing students in research, public speaking, diplomacy, negotiation, debating and resolution drafting.',
      icon: Mic,
    },
    {
      title: 'Secretariat Development',
      text: 'Training and mentoring the student organising committee and leadership team.',
      icon: Users,
    },
    {
      title: 'Operational and Logistical Management',
      text: 'Coordinating venue requirements, registrations, documentation, resources and conference arrangements.',
      icon: Truck,
    },
    {
      title: 'Conference Execution',
      text: 'Managing the proceedings, committee operations, delegate experience and overall conference delivery.',
      icon: Gavel,
    },
  ] satisfies { title: string; text: string; icon: LucideIcon }[],
  outcome:
    'The programme enables institutions to introduce a structured simulation of international diplomacy and parliamentary proceedings while giving students practical exposure to leadership, decision-making and collaborative problem-solving.',
  glance: [
    { label: 'Programme type', value: 'End-to-end Model United Nations implementation initiative' },
    {
      label: 'Designed for',
      value: 'Educational institutions seeking to establish and host their own MUN conferences',
    },
    { label: 'Scope', value: 'The complete conference lifecycle' },
    {
      label: 'Includes',
      value: 'Conceptualisation, delegate training, secretariat development, logistics and execution',
    },
  ] satisfies GlanceItem[],
}

/* ------------------------------------------------------------------- GLP */
export const glp = {
  intro:
    'The Global Leadership Programme is a comprehensive five-month student development initiative designed to strengthen the personal, communication and intellectual capabilities of young learners.',
  dimensionsLead: 'The programme integrates three essential dimensions of development:',
  dimensions: [
    {
      id: 'public-speaking',
      number: '01',
      title: 'Public Speaking and Communication',
      text: 'Students develop the ability to articulate thoughts confidently, structure arguments, engage audiences and communicate effectively through interactive sessions, speaking exercises, presentations and practical activities.',
      icon: Mic,
    },
    {
      id: 'personality-leadership',
      number: '02',
      title: 'Personality and Leadership Development',
      text: 'Through guided activities and personalised mentoring, students work on self-confidence, interpersonal communication, teamwork, leadership, decision-making, self-expression and overall personality development.',
      icon: Sparkles,
    },
    {
      id: 'geopolitical-awareness',
      number: '03',
      title: 'Geopolitical Awareness and Global Perspectives',
      text: 'Students are introduced to international affairs, global developments, diplomacy, international relations and contemporary geopolitical issues. This component encourages curiosity, informed discussion, analytical thinking and a broader understanding of the world.',
      icon: Globe,
    },
  ] satisfies { id: string; number: string; title: string; text: string; icon: LucideIcon }[],
  approach: {
    title: 'Our Approach',
    text: 'The programme follows a structured learning methodology with individual attention and continuous engagement. Students are encouraged to participate, practise, receive constructive feedback and progressively improve their capabilities.',
    steps: ['Participate', 'Practise', 'Receive constructive feedback', 'Progressively improve'],
  },
  assessment: {
    title: 'Individual Student Assessment and Development Reports',
    paragraphs: [
      'An important feature of the Global Leadership Programme is its individualised assessment framework.',
      'Each participating student receives a comprehensive development report documenting their engagement, participation, demonstrated competencies, progress throughout the programme and areas for further improvement.',
      'The report provides students, parents and educational institutions with a meaningful overview of the student’s development journey.',
    ],
    reportContains: [
      'Engagement',
      'Participation',
      'Demonstrated competencies',
      'Progress throughout the programme',
      'Areas for further improvement',
    ],
    audiences: ['Students', 'Parents', 'Educational institutions'],
  },
  outcomes: {
    title: 'Expected Outcomes',
    lead: 'By the completion of the five-month programme, students are encouraged to demonstrate:',
    items: [
      'Greater confidence in public speaking and self-expression.',
      'Improved verbal communication and presentation abilities.',
      'Stronger interpersonal and collaborative skills.',
      'Improved critical thinking and analytical abilities.',
      'Greater awareness of international affairs and contemporary issues.',
      'Better leadership, decision-making and self-management capabilities.',
    ],
  },
  closing:
    'Our objective is not simply to teach students how to speak, but to help them become more confident, articulate, aware and self-assured individuals.',
  glance: [
    { label: 'Duration', value: 'Five-month structured programme' },
    {
      label: 'Dimensions',
      value: 'Public speaking, personality and leadership development, geopolitical awareness',
    },
    {
      label: 'Learning model',
      value: 'Individual attention and continuous engagement',
    },
    { label: 'Assessment', value: 'Individual student assessment' },
    { label: 'Reporting', value: 'Comprehensive student development report' },
  ] satisfies GlanceItem[],
}

/* ------------------------------------------------------------- Placement */
export const placement = {
  intro: [
    'Our Placement Training Programme is designed to equip students with the essential communication, interpersonal and professional skills required to navigate recruitment processes and early-career opportunities.',
    'The programme focuses on bridging the gap between academic qualifications and workplace expectations through practical, structured training.',
  ],
  keyAreasLead: 'Key areas include',
  keyAreas: [
    { text: 'Interview preparation and mock interviews.', icon: UserRoundCheck },
    { text: 'Group discussions and communication exercises.', icon: MessagesSquare },
    { text: 'Resume and professional profile development.', icon: FileUser },
    { text: 'Corporate etiquette and workplace communication.', icon: Handshake },
    { text: 'Presentation skills and professional self-expression.', icon: Presentation },
    { text: 'Confidence building and situational problem-solving.', icon: Target },
  ] satisfies { text: string; icon: LucideIcon }[],
  bridge: {
    from: 'Academic qualifications',
    to: 'Workplace expectations',
    method: 'Practical, structured training',
  },
  closing:
    'Through practical exercises and guided feedback, we help students approach professional opportunities with greater preparedness, confidence and clarity.',
  glance: [
    {
      label: 'Focus',
      value: 'Essential communication, interpersonal and professional skills',
    },
    {
      label: 'Purpose',
      value: 'Navigating recruitment processes and early-career opportunities',
    },
    { label: 'Method', value: 'Practical exercises and guided feedback' },
  ] satisfies GlanceItem[],
}

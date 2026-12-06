import {
  Award,
  Briefcase,
  Compass,
  Globe,
  Handshake,
  Hourglass,
  Landmark,
  Layers,
  Lightbulb,
  Mic,
  MessagesSquare,
  Route,
  School,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  UserRoundCheck,
  Building2,
  ClipboardCheck,
  Repeat,
  type LucideIcon,
} from 'lucide-react'

/* ----------------------------------------------------------------------------
   Source of truth: Content.txt. Wording is preserved; only light typographic
   polish (curly apostrophes) has been applied.
   -------------------------------------------------------------------------- */

export const intro = {
  eyebrow: 'About DenexSage Leadership',
  title: 'Developing Capabilities Beyond the Classroom',
  paragraphs: [
    'DenexSage Leadership is a youth development and educational training organisation dedicated to preparing students for the challenges and opportunities of an evolving world.',
    'We specialise in public speaking, personality development, leadership training, Model United Nations conferences, geopolitical awareness and placement training. Through structured programmes, experiential learning and institutional collaborations, we create opportunities for students to strengthen their abilities, discover their potential and develop the confidence to lead.',
    'Our work is driven by the belief that education must extend beyond textbooks and examinations. In an increasingly interconnected and competitive world, communication, critical thinking, collaboration, awareness and leadership are essential capabilities.',
  ],
  closing:
    'At DenexSage Leadership, we work towards making these capabilities an integral part of a student’s learning journey.',
}

export interface FocusArea {
  id: string
  title: string
  description: string
  icon: LucideIcon
  to: string
}

export const focusAreas: FocusArea[] = [
  {
    id: 'public-speaking',
    title: 'Public Speaking',
    description:
      'Clarity of thought, articulate expression, persuasive communication and stage confidence.',
    icon: Mic,
    to: '/programmes/global-leadership-programme#public-speaking',
  },
  {
    id: 'personality-development',
    title: 'Personality Development',
    description:
      'Confidence, interpersonal relationships, teamwork, decision-making and self-awareness.',
    icon: Sparkles,
    to: '/programmes/global-leadership-programme#personality-leadership',
  },
  {
    id: 'leadership-training',
    title: 'Leadership Training',
    description:
      'The personal attributes needed to lead in academic, social and professional environments.',
    icon: Compass,
    to: '/programmes/global-leadership-programme#personality-leadership',
  },
  {
    id: 'model-united-nations',
    title: 'Model United Nations',
    description:
      'Structured simulations of international diplomacy and parliamentary proceedings.',
    icon: Landmark,
    to: '/programmes/campus-mun-immersion',
  },
  {
    id: 'geopolitical-awareness',
    title: 'Geopolitical Awareness',
    description:
      'International affairs, diplomacy, international relations and contemporary global issues.',
    icon: Globe,
    to: '/programmes/global-leadership-programme#geopolitical-awareness',
  },
  {
    id: 'placement-training',
    title: 'Placement Training',
    description:
      'Interview preparation, group discussions, resume development and corporate etiquette.',
    icon: Briefcase,
    to: '/programmes/placement-training',
  },
]

export const stats = [
  { value: '10+', label: 'Years of collective team experience' },
  { value: '6', label: 'Areas of expertise' },
  { value: '3', label: 'Flagship programmes' },
  { value: '5', label: 'Months in the structured GLP journey' },
]

export const about = {
  eyebrow: 'Who We Are',
  title: 'Bridging Academic Learning and Practical Capability',
  paragraphs: [
    'DenexSage Leadership was established with a clear objective: to bridge the gap between academic learning and the practical skills essential for personal, professional and leadership development.',
    'We work at the intersection of education, youth development and experiential learning, partnering with educational institutions to deliver structured training programmes, student development initiatives and large-scale academic simulations.',
    'Our areas of expertise include public speaking, personality development, leadership development, geopolitical education, Model United Nations conferences and placement training.',
    'With a team bringing together over a decade of cumulative experience in the field of public speaking, conference management and institutional training, we combine practical expertise with a student-centric approach to deliver meaningful learning experiences.',
  ],
  philosophy:
    'Our philosophy is simple: every student has potential, but the right environment, guidance and opportunities are essential to help that potential translate into capability.',
}

export const visionMission = {
  vision: {
    title: 'Our Vision',
    text: 'To create a generation of confident, articulate, informed and responsible individuals equipped to navigate an increasingly complex world and contribute meaningfully to society.',
  },
  mission: {
    title: 'Our Mission',
    text: 'To make holistic student development an integral part of education by delivering structured, engaging and outcome-oriented programmes that strengthen communication, leadership, critical thinking and professional capabilities.',
  },
  achieve:
    'We aim to achieve this through meaningful institutional partnerships, personalised training methodologies and experiential learning opportunities that encourage students to move beyond theoretical knowledge and apply their abilities in real-world settings.',
  pillars: [
    { title: 'Meaningful institutional partnerships', icon: Handshake },
    { title: 'Personalised training methodologies', icon: UserRoundCheck },
    { title: 'Experiential learning opportunities', icon: Lightbulb },
  ],
}

export const programmeCategories = [
  {
    title: 'Institutional Programmes',
    text: 'Programmes designed and delivered in collaboration with schools and educational institutions.',
    icon: School,
  },
  {
    title: 'Training and Development Services',
    text: 'Focused learning experiences designed to develop individual student capabilities.',
    icon: Users,
  },
]

export const additionalServices = [
  {
    id: 'public-speaking',
    title: 'Public Speaking and Communication Training',
    text: 'Focused training sessions designed to help students develop clarity of thought, articulate expression, persuasive communication and stage confidence. Our methodology combines practical speaking exercises, structured feedback, interactive activities and progressive skill development.',
    icon: Mic,
    enquiry: 'public-speaking',
  },
  {
    id: 'personality-leadership',
    title: 'Personality and Leadership Development',
    text: 'Structured development sessions aimed at strengthening confidence, interpersonal relationships, teamwork, decision-making, self-awareness and leadership capabilities. The emphasis is on helping students develop the personal attributes necessary to navigate academic, social and professional environments.',
    icon: Compass,
    enquiry: 'personality-leadership',
  },
]

export interface WhyChooseItem {
  title: string
  text: string
  icon: LucideIcon
}

export const whyChoose: WhyChooseItem[] = [
  {
    title: 'Over a Decade of Collective Experience',
    text: 'Our team brings together more than ten years of cumulative experience across public speaking, Model United Nations conferences, youth engagement and educational institutional training.',
    icon: Hourglass,
  },
  {
    title: 'Proven Conference Management Experience',
    text: 'The leadership and management team comprises individuals associated with the conceptualisation, organisation and execution of several prominent Model United Nations conferences and large-scale student initiatives. Our team’s experience includes conferences such as MIT MUN Pune, Narmada MUN Pune, Indrayani MUN Pune in association with Ness Wadia College of Commerce, New Delhi Institutional Model United Nations (NDMUN), Thakur International School Model United Nations and Thakur Public School Model United Nations.',
    icon: Award,
  },
  {
    title: 'Institution-Centric Approach',
    text: 'We recognise that every educational institution has different requirements, student demographics and learning objectives. Our programmes are designed to accommodate institutional priorities rather than follow a one-size-fits-all model.',
    icon: School,
  },
  {
    title: 'Personalised Student Development',
    text: 'We believe meaningful development requires individual attention. Our training methodologies incorporate student participation, continuous feedback, performance assessment and constructive mentoring.',
    icon: UserRoundCheck,
  },
  {
    title: 'End-to-End Programme Execution',
    text: 'From conceptualisation and planning to training, coordination and final execution, we provide institutions with a structured and comprehensive programme management approach.',
    icon: Route,
  },
  {
    title: 'Outcome-Oriented Methodology',
    text: 'Our focus extends beyond conducting sessions or organising events. We emphasise measurable participation, individual development, skill enhancement and structured assessment wherever applicable.',
    icon: Target,
  },
  {
    title: 'Commitment to Delivery',
    text: 'We believe credibility is built through execution. We are committed to delivering our responsibilities with professionalism, accountability and attention to detail, ensuring that every institutional engagement receives the attention it deserves.',
    icon: ShieldCheck,
  },
]

export const approach = {
  eyebrow: 'Our Approach and Methodology',
  title: 'Learning Built on Participation, Practice and Feedback',
  intro:
    'At DenexSage Leadership, we believe that effective learning requires more than information delivery. It requires participation, practice, constructive feedback and consistent improvement.',
  lead: 'Our methodology is built around five key principles:',
  steps: [
    {
      title: 'Understanding Institutional Requirements',
      text: 'We begin by understanding the institution’s objectives, student profiles, expectations and programme requirements before designing an appropriate engagement.',
      icon: Building2,
    },
    {
      title: 'Structured Programme Design',
      text: 'Every initiative follows a defined framework, with clearly established learning objectives, session structures, activities and expected outcomes.',
      icon: Layers,
    },
    {
      title: 'Personalised Attention',
      text: 'Particularly within our Global Leadership Programme, we place emphasis on individual participation, student-specific feedback and the identification of developmental areas.',
      icon: UserRoundCheck,
    },
    {
      title: 'Experiential Learning',
      text: 'We encourage learning through practical exercises, simulations, presentations, debates, group discussions, collaborative activities and real-world scenarios.',
      icon: MessagesSquare,
    },
    {
      title: 'Assessment and Continuous Improvement',
      text: 'We incorporate feedback mechanisms, participation assessments and individual development reports wherever applicable, enabling students and institutions to understand progress and identify further opportunities for growth.',
      icon: Repeat,
    },
  ],
  closing:
    'Our approach combines structured instruction with practical application, ensuring that students are not merely exposed to new concepts but are encouraged to develop and apply them.',
}

export const nep = {
  eyebrow: 'National Education Policy 2020',
  title: 'Supporting the Vision of Holistic Education',
  paragraphs: [
    'India’s National Education Policy 2020 recognises the importance of moving beyond rote learning towards a more holistic, multidisciplinary and experiential approach to education.',
    'The policy emphasises the development of critical thinking, communication, collaboration, problem-solving, creativity and other essential 21st-century competencies.',
    'At DenexSage Leadership, our programmes are designed around these broader educational objectives.',
    'Through public speaking, leadership development, geopolitical learning, Model United Nations simulations and professional skill-building, we seek to complement conventional academic education with opportunities for practical learning and personal development.',
  ],
  closing:
    'We believe that the future of education lies in developing not only knowledgeable students, but also confident communicators, thoughtful decision-makers and responsible global citizens.',
  pillars: [
    {
      title: 'Communication',
      text: 'Public speaking, presentations and structured feedback build clear, confident expression.',
      icon: Mic,
    },
    {
      title: 'Critical Thinking',
      text: 'Debate, research and geopolitical learning encourage analytical, informed thinking.',
      icon: Lightbulb,
    },
    {
      title: 'Experiential Learning',
      text: 'Simulations, group discussions and real-world scenarios turn concepts into practice.',
      icon: ClipboardCheck,
    },
    {
      title: 'Collaboration',
      text: 'Committee work and team activities develop collaborative problem-solving.',
      icon: Users,
    },
    {
      title: 'Leadership',
      text: 'Guided activities and mentoring strengthen decision-making and self-management.',
      icon: Compass,
    },
    {
      title: 'Holistic Development',
      text: 'Personality, awareness and professional skill-building complement academic learning.',
      icon: Sparkles,
    },
  ],
  disclaimer:
    'DenexSage Leadership is an independent organisation. This section describes how our programmes complement the broader objectives of NEP 2020; it does not imply any government affiliation, approval or endorsement.',
}

export const finalCta = {
  title: 'Let’s Build Something Meaningful Together.',
  text: 'Partner with DenexSage Leadership to introduce structured student development programmes, organise impactful Model United Nations conferences and strengthen the communication and leadership capabilities of young learners.',
  button: 'Get in Touch',
}

export const contactCopy = {
  title: 'Let’s Build Something Meaningful Together',
  paragraphs: [
    'Whether you are an educational institution looking to introduce structured student development programmes, organise a Model United Nations conference or strengthen your students’ communication and leadership capabilities, DenexSage Leadership would be delighted to collaborate with you.',
    'Get in touch with our team to explore opportunities for institutional partnerships, programme implementation and student development initiatives.',
  ],
  connect: 'Connect with DenexSage Leadership.',
}

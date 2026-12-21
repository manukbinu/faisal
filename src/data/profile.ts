/**
 * All of the site's content lives in this file.
 *
 * Edit the text here and every section updates; the components hold no text
 * about Faisal of their own. Everything comes from his CV, with one exception:
 * the skill percentages (see `tech` below) are estimates for him to correct.
 *
 * Text wrapped in **double asterisks** is shown in bold.
 *
 * Keep this file plain data with no imports. vite.config.ts (page title and
 * link-preview tags) and scripts/make-og.mjs (preview image) read it too.
 */

/** Icons available to the content. Each name is mapped to a drawing in components/Icon.tsx. */
export type IconName =
  | 'arrow-down'
  | 'arrow-left'
  | 'arrow-right'
  | 'arrows-left-right'
  | 'award'
  | 'briefcase'
  | 'building'
  | 'bullhorn'
  | 'calendar'
  | 'car'
  | 'certificate'
  | 'check'
  | 'chevron-right'
  | 'circle-check'
  | 'code'
  | 'compass'
  | 'cubes'
  | 'database'
  | 'desktop'
  | 'diagram'
  | 'download'
  | 'envelope'
  | 'globe'
  | 'graduation'
  | 'language'
  | 'laptop-code'
  | 'layers'
  | 'linkedin'
  | 'list-check'
  | 'location'
  | 'mobile'
  | 'paper-plane'
  | 'pen-ruler'
  | 'phone'
  | 'plug'
  | 'rocket'
  | 'school'
  | 'star'
  | 'terminal'
  | 'trophy'
  | 'users'
  | 'whatsapp'
  | 'wordpress'
  | 'xmark'

/** Brand logos available to the skill cards (components/Icon.tsx). */
export type BrandLogo =
  | 'angular'
  | 'bootstrap'
  | 'css'
  | 'git'
  | 'html5'
  | 'javascript'
  | 'jquery'
  | 'mysql'
  | 'php'
  | 'sass'
  | 'wordpress'

export interface IconText {
  icon: IconName
  text: string
}

export interface Stat {
  /** A number in it ("15+") counts up when it scrolls into view. */
  value: string
  label: string
}

export interface Award {
  icon: IconName
  /** Colour of the icon tile. */
  tone: 'gold' | 'cyan' | 'blue'
  title: string
  org: string
  detail: string
}

export interface TagGroup {
  title: string
  icon: IconName
  items: string[]
}

export interface TechSkill {
  category: string
  name: string
  /** Give a brand `logo`, or an `icon` for skills that have no logo. */
  logo?: BrandLogo
  icon?: IconName
  /** 0 to 100: the length of the bar. */
  proficiency: number
}

export interface Job {
  company: string
  place: string
  /** First and last year. Use `null` as the end of a current role. */
  start: number
  end: number | null
  /** Job title. The CV gives none, so the employer is the heading until one is added. */
  role?: string
  bullets: string[]
}

export interface Project {
  icon: IconName
  name: string
  description: string
  bullets: string[]
  stack: string[]
}

export interface Certification {
  title: string
  topics: string
  issuer?: string
  url?: string
}

export interface Education {
  title: string
  school: string
  years: string
}

/** One card on the "Explore My Journey" map, placed on a 3000 × 2000 canvas. */
export interface JourneyNode {
  id: string
  kind: 'hero' | 'role' | 'skills' | 'project' | 'award' | 'cta'
  x: number
  y: number
  icon: IconName
  tag: string
  title: string
  sub: string
  items: string[]
}

/** One step of the guided tour: fly to a node (or a point) at a zoom level. */
export interface JourneyStop {
  node?: string
  x?: number
  y?: number
  scale: number
  code: string
  caption: string
}

export interface Profile {
  name: string
  /** Shown in the opening intro only. */
  fullName: string
  /** The name he goes by, for greetings such as "Hello Faisal". */
  shortName: string
  initials: string
  headline: string
  location: string
  city: string
  countryCode: string
  contact: {
    email: string
    /** Shown as written; links use its digits. */
    phone: string
    phoneLabel: string
    /** One entry per WhatsApp number. Leave `number` out to use the phone number above. */
    whatsapp: Array<{ label: string; number?: string }>
    whatsappGreeting: string
    linkedin: string
    linkedinLabel: string
    locationLabel: string
    /** File name of the CV inside public/. */
    cv: string
  }
  hero: {
    greeting: string
    /** The first is emphasised; all are separated by dots under the name. */
    titles: string[]
    intro: string
    badges: IconText[]
    /** The two pills that float beside the photo. */
    chips: [IconText, IconText]
  }
  about: {
    paragraphs: string[]
    stats: Stat[]
  }
  awards: Award[]
  skills: {
    /** Shown first, as a cloud of tags: his headline discipline. */
    lead: TagGroup
    tech: TechSkill[]
    /** More tag clouds, after the skill cards. */
    more: TagGroup[]
  }
  experience: Job[]
  projects: Project[]
  certifications: Certification[]
  certificationTags: string[]
  education: Education[]
  contactIntro: string
  journey: {
    nodes: JourneyNode[]
    tour: JourneyStop[]
  }
  seo: { description: string }
}

/**
 * Employer names, each spelled once. The CV writes "Advansoft" in one place
 * and "Advasoft LLC" in another, and both "Ionob" and "ioNob": confirm the
 * right forms with Faisal and change them here.
 */
const ORG = {
  ionob: 'Ionob Technologies',
  emids: 'Emids Technologies',
  bten70: 'Bten70',
  advansoft: 'Advansoft',
  ipix: 'IPIX Solutions',
  channelsoftech: 'Channelsoftech Private Limited',
} as const

const EMAIL = 'faisalnijas@gmail.com'

export const profile: Profile = {
  name: 'Muhammed Faisal',
  fullName: 'Vadakkayil Muhammed Faisal',
  shortName: 'Faisal',
  initials: 'MF',
  headline: 'Full Stack Developer & UI/UX Designer',
  location: 'Dubai, United Arab Emirates',
  city: 'Dubai',
  countryCode: 'AE',

  contact: {
    email: EMAIL,
    phone: '+971 50 842 2325',
    phoneLabel: 'Phone (UAE)',
    whatsapp: [{ label: 'UAE' }],
    whatsappGreeting: 'Hi Faisal, I saw your portfolio and would like to talk about an opportunity.',
    linkedin: 'https://www.linkedin.com/in/muhammed-faisal-88383a119/',
    linkedinLabel: 'linkedin.com/in/muhammed-faisal-88383a119',
    locationLabel: 'Dubai, UAE',
    cv: 'Muhammed-Faisal-CV.pdf',
  },

  hero: {
    greeting: 'Hello, I’m',
    titles: ['Full Stack Developer', 'UI/UX Designer', 'AI / ML Engineer'],
    intro:
      'Full stack developer and UI/UX designer with **10+ years** of experience building responsive web applications — from Angular interfaces and RESTful APIs to databases and WordPress websites.',
    badges: [
      { icon: 'location', text: 'Dubai, UAE (Available Immediately)' },
      { icon: 'car', text: 'UAE Driving Licence · Willing to Travel' },
    ],
    chips: [
      { icon: 'trophy', text: 'Best UI/UX Designer 2022' },
      { icon: 'code', text: '10+ Years in Web' },
    ],
  },

  about: {
    paragraphs: [
      'I’m a **full stack developer and UI/UX designer** based in Dubai. My experience covers web development, digital solutions and project coordination, across both software development and digital marketing.',
      'My core stack is **HTML, CSS, JavaScript and Angular**, alongside **PHP and WordPress** — building responsive interfaces, integrating RESTful APIs and keeping websites running well.',
      'I manage client relationships, coordinate technical teams and deliver projects efficiently, shaping solutions around business objectives with a strong focus on **quality, client satisfaction and business growth**.',
      'My design work earned the **Best UI/UX Designer award** at Ionob Technologies in 2022, and an award from Advansoft in Dubai for delivering the company website.',
    ],
    // Each number is taken from the CV's dates: first job in 2011, six
    // employers, the Advansoft role in Dubai from 2014 to 2018, two awards.
    stats: [
      { value: '10+', label: 'Years Experience' },
      { value: '6', label: 'Companies' },
      { value: '4', label: 'Years in Dubai' },
      { value: '2', label: 'Awards Won' },
    ],
  },

  awards: [
    {
      icon: 'trophy',
      tone: 'gold',
      title: 'Best UI/UX Designer 2022',
      org: ORG.ionob,
      detail:
        'Awarded by Ionob Technologies in recognition of design excellence and contributions to user interface and user experience design.',
    },
    {
      icon: 'award',
      tone: 'cyan',
      title: 'Award for Website Delivery',
      org: `${ORG.advansoft}, Dubai`,
      detail: 'Received from Advansoft for successfully completing and delivering the company website.',
    },
  ],

  skills: {
    lead: {
      title: 'UI/UX & Design',
      icon: 'pen-ruler',
      items: [
        'User Interface Design',
        'User Experience Optimization',
        'Wireframing',
        'Prototyping',
        'Usability Improvement',
      ],
    },

    // ESTIMATES. The CV gives no skill ratings, so each `proficiency` below was
    // set from how much the skill features in it. Faisal should replace them
    // with his own numbers.
    tech: [
      { category: 'Frontend', name: 'HTML5', logo: 'html5', proficiency: 95 },
      { category: 'Frontend', name: 'CSS3', logo: 'css', proficiency: 95 },
      { category: 'Frontend', name: 'SASS', logo: 'sass', proficiency: 85 },
      { category: 'Frontend', name: 'JavaScript', logo: 'javascript', proficiency: 88 },
      { category: 'Frontend', name: 'Angular', logo: 'angular', proficiency: 88 },
      { category: 'Frontend', name: 'jQuery', logo: 'jquery', proficiency: 82 },
      { category: 'Frontend', name: 'Bootstrap', logo: 'bootstrap', proficiency: 85 },
      { category: 'Frontend', name: 'Responsive Design', icon: 'mobile', proficiency: 95 },

      { category: 'Backend & CMS', name: 'WordPress', logo: 'wordpress', proficiency: 85 },
      { category: 'Backend & CMS', name: 'PHP', logo: 'php', proficiency: 75 },
      { category: 'Backend & CMS', name: 'RESTful APIs', icon: 'diagram', proficiency: 82 },
      { category: 'Backend & CMS', name: 'API Integration', icon: 'plug', proficiency: 85 },

      { category: 'Database & Tools', name: 'MySQL', logo: 'mysql', proficiency: 78 },
      { category: 'Database & Tools', name: 'Database Management', icon: 'database', proficiency: 75 },
      { category: 'Database & Tools', name: 'Git', logo: 'git', proficiency: 80 },
    ],

    more: [
      {
        title: 'Web Development',
        icon: 'globe',
        items: [
          'Website Development',
          'Full Stack Development',
          'Responsive Design',
          'Website Maintenance',
          'CMS Management',
        ],
      },
      {
        title: 'Digital Marketing',
        icon: 'bullhorn',
        items: [
          'SEO',
          'Social Media Management',
          'Digital Advertising',
          'Content Strategy',
          'Online Brand Development',
        ],
      },
      {
        title: 'Project Management',
        icon: 'list-check',
        items: [
          'Project Planning',
          'Task Coordination',
          'Timeline Management',
          'Quality Assurance',
          'Resource Coordination',
        ],
      },
      {
        title: 'Team Collaboration',
        icon: 'users',
        items: [
          'Cross-Functional Collaboration',
          'Team Coordination',
          'Problem-Solving',
          'Process Improvement',
          'Technical Documentation',
        ],
      },
      {
        title: 'Languages',
        icon: 'language',
        items: ['English (Fluent)', 'Hindi (Fluent)', 'Malayalam (Native)', 'Arabic (Read & Write)'],
      },
    ],
  },

  // Any order works here: the page sorts by start year, newest first.
  experience: [
    {
      company: ORG.ionob,
      place: 'Govt. Cyber Park, Calicut, Kerala, India',
      start: 2021,
      end: null,
      bullets: [
        'Build responsive user interfaces for an ERP web application for Worldstar Holding, Dubai, using Angular components and services',
        'Integrate RESTful APIs so front-end applications and back-end services communicate seamlessly',
        'Develop and maintain RESTful APIs that support application features and third-party integrations',
        'Manage database operations, including data retrieval, updates and integration with back-end services',
        'Troubleshoot and resolve technical issues to keep the application stable and reliable',
        'Handle website updates, content changes and ongoing maintenance',
      ],
    },
    {
      company: ORG.emids,
      place: 'Bommanahalli, Bangalore, India',
      start: 2020,
      end: 2021,
      bullets: [
        'Maintained applications built with jQuery, HTML5, JavaScript, Angular and Bootstrap, with strong CSS and SASS',
        'Created reusable Angular components, services and modules to improve maintainability',
        'Worked with UI/UX designers to turn wireframes and design concepts into functional web pages',
        'Developed reusable UI components to improve code maintainability and development efficiency',
        'Integrated front-end interfaces with back-end APIs for seamless data communication',
      ],
    },
    {
      company: ORG.bten70,
      place: 'Thiruvalla, Pathanamthitta, Kerala, India',
      start: 2018,
      end: 2020,
      bullets: [
        'Maintained and updated existing websites to improve functionality, compatibility and performance',
        'Optimized API performance and database queries to improve response times',
        'Assisted in deploying web applications and resolving production issues',
        'Used Git for version control, source code management and team collaboration',
      ],
    },
    {
      company: ORG.advansoft,
      place: 'Dubai World Trade Centre, Dubai, UAE',
      start: 2014,
      end: 2018,
      bullets: [
        'Designed and developed the company website to establish a professional online presence',
        'Created responsive pages for a seamless experience across desktop, tablet and mobile',
        'Implemented flexible layouts, media queries and responsive navigation components',
        'Collaborated with cross-functional teams to deliver solutions aligned with organizational requirements',
        'Troubleshot and resolved front-end issues to improve performance and reliability',
        'Received a company award for successfully completing and delivering the website',
      ],
    },
    {
      company: ORG.ipix,
      place: 'KINFRA Techno Park, Kakkanchery, Kozhikode, Kerala, India',
      start: 2012,
      end: 2014,
      bullets: [
        'Developed responsive WordPress websites using themes, plugins and custom code',
        'Built and maintained websites with WordPress, PHP, HTML, CSS, JavaScript and MySQL',
        'Supported website testing and debugging to identify and resolve technical issues',
      ],
    },
    {
      company: ORG.channelsoftech,
      place: 'Seshadripuram, Bangalore, India',
      start: 2011,
      end: 2012,
      bullets: [
        'Customized website designs, layouts and features to meet business needs',
        'Integrated website forms and interactive elements to improve user engagement',
        'Updated website content, images and layouts to keep them accurate and consistent',
        'Worked with senior developers to complete website development tasks',
      ],
    },
  ],

  projects: [
    {
      icon: 'layers',
      name: 'ERP Web Application — Worldstar Holding, Dubai',
      description: `ERP web application built at ${ORG.ionob} for Worldstar Holding, Dubai.`,
      bullets: [
        'Developed responsive user interfaces for the application',
        'Implemented Angular components and services',
        'Integrated back-end APIs for seamless data communication',
      ],
      stack: ['Angular', 'RESTful APIs', 'Responsive UI'],
    },
    {
      icon: 'desktop',
      name: `${ORG.advansoft} Company Website`,
      description:
        'Company website designed and developed to establish a professional online presence for Advansoft in Dubai.',
      bullets: [
        'Responsive pages across desktop, tablet and mobile',
        'Flexible layouts, media queries and responsive navigation',
        'Recognised with a company award for its delivery',
      ],
      stack: ['Web Design', 'Responsive Design', 'Media Queries'],
    },
    {
      icon: 'wordpress',
      name: `WordPress Websites — ${ORG.ipix}`,
      description:
        'Responsive WordPress websites built with themes, plugins and custom code.',
      bullets: [
        'Developed and maintained with WordPress, PHP, HTML, CSS, JavaScript and MySQL',
        'Supported testing and debugging to identify and resolve technical issues',
      ],
      stack: ['WordPress', 'PHP', 'MySQL', 'JavaScript'],
    },
  ],

  // The CV names no issuer or date. Add `issuer` and `url` when Faisal confirms them.
  certifications: [
    {
      title: 'Responsive Web Design Certification',
      topics: 'HTML, CSS, responsive layouts, Flexbox and CSS Grid.',
    },
    {
      title: 'JavaScript Algorithms and Data Structures',
      topics: 'JavaScript fundamentals, functions, arrays, objects, algorithms and data structures.',
    },
  ],
  certificationTags: ['#HTML', '#CSS', '#Flexbox', '#CSSGrid', '#JavaScript', '#Algorithms'],

  education: [
    {
      title: 'Bachelor in Computer Science',
      school: 'University of Calicut, Kerala, India',
      years: '2008 – 2011',
    },
    {
      title: 'Higher Secondary Education',
      school: 'Board of Kerala',
      years: '2005 – 2007',
    },
  ],

  contactIntro:
    'I’m actively looking for Full Stack Developer and UI/UX Designer roles in the UAE. Available immediately.',

  // "Explore My Journey": the career drawn as a map. Nodes sit on a 3000 × 2000
  // canvas around the centre (1500, 1000); the tour flies between them in order.
  journey: {
    nodes: [
      {
        id: 'origin',
        kind: 'hero',
        x: 1500,
        y: 1000,
        icon: 'terminal',
        tag: 'root@faisal:~$',
        title: 'Muhammed Faisal',
        sub: 'Full Stack Developer · UI/UX Designer',
        items: [],
      },
      {
        id: 'r2011',
        kind: 'role',
        x: 460,
        y: 640,
        icon: 'code',
        tag: 'module.load("2011")',
        title: 'Channelsoftech',
        sub: 'Bangalore · 2011 – 2012',
        items: [
          'Customized website designs & layouts',
          'Forms & interactive elements',
          'Worked with senior developers',
        ],
      },
      {
        id: 'r2012',
        kind: 'role',
        x: 940,
        y: 510,
        icon: 'wordpress',
        tag: 'module.load("2012")',
        title: 'IPIX Solutions',
        sub: 'Kozhikode · 2012 – 2014',
        items: ['Responsive WordPress websites', 'PHP · MySQL · JavaScript', 'Testing & debugging'],
      },
      {
        id: 'r2014',
        kind: 'role',
        x: 1500,
        y: 490,
        icon: 'desktop',
        tag: 'module.load("2014")',
        title: 'Advansoft',
        sub: 'Dubai, UAE · 2014 – 2018',
        items: [
          'Designed & built the company website',
          'Responsive across every device',
          'Company award for its delivery',
        ],
      },
      {
        id: 'r2018',
        kind: 'role',
        x: 2060,
        y: 510,
        icon: 'cubes',
        tag: 'module.load("2018")',
        title: 'Bten70',
        sub: 'Kerala · 2018 – 2020',
        items: ['Website maintenance & updates', 'API & database query tuning', 'Git version control'],
      },
      {
        id: 'r2020',
        kind: 'role',
        x: 2540,
        y: 640,
        icon: 'laptop-code',
        tag: 'module.load("2020")',
        title: 'Emids Technologies',
        sub: 'Bangalore · 2020 – 2021',
        items: ['Reusable Angular components', 'Wireframes into web pages', 'jQuery · Bootstrap · SASS'],
      },
      {
        id: 'r2021',
        kind: 'role',
        x: 2640,
        y: 1050,
        icon: 'diagram',
        tag: 'module.load("2021")',
        title: 'Ionob Technologies',
        sub: 'Calicut · 2021 – Present',
        items: [
          'ERP UI for Worldstar Holding, Dubai',
          'Angular components & services',
          'RESTful API integration',
        ],
      },
      {
        id: 'skills',
        kind: 'skills',
        x: 2360,
        y: 1440,
        icon: 'layers',
        tag: 'import { stack }',
        title: 'Full Stack & Design',
        sub: 'What I build with',
        items: [
          'HTML · CSS · SASS · JavaScript',
          'Angular · jQuery · Bootstrap',
          'PHP · WordPress · MySQL',
          'UI/UX · Wireframing · Prototyping',
        ],
      },
      {
        id: 'projects',
        kind: 'project',
        x: 1790,
        y: 1470,
        icon: 'rocket',
        tag: '$ deploy --prod',
        title: 'Selected Projects',
        sub: 'Web apps & websites, shipped',
        items: ['ERP Web Application — Worldstar Holding', 'Advansoft Company Website', 'WordPress Websites'],
      },
      {
        id: 'awards',
        kind: 'award',
        x: 1210,
        y: 1470,
        icon: 'trophy',
        tag: 'achievement.unlock()',
        title: 'Recognition',
        sub: 'Awarded & certified',
        items: [
          'Best UI/UX Designer 2022',
          'Advansoft website delivery award',
          'Responsive Web Design certification',
          'JavaScript Algorithms & Data Structures',
        ],
      },
      {
        id: 'contact',
        kind: 'cta',
        x: 560,
        y: 1400,
        icon: 'paper-plane',
        tag: '$ connect --now',
        title: 'Let’s build together',
        sub: 'Dubai, UAE · Available immediately',
        items: [EMAIL],
      },
    ],

    tour: [
      { node: 'origin', scale: 1.5, code: '$ whoami', caption: 'Muhammed Faisal — where the journey begins' },
      { x: 1500, y: 1000, scale: 0.5, code: '$ git log --graph', caption: '10+ years, mapped as one connected system' },
      { node: 'r2011', scale: 1.25, code: '> 2011', caption: 'It started in Bangalore — customizing websites' },
      { node: 'r2012', scale: 1.25, code: '> 2012', caption: 'Building WordPress websites at IPIX Solutions' },
      { node: 'r2014', scale: 1.25, code: '> 2014', caption: 'Four years in Dubai — the Advansoft website' },
      { node: 'r2018', scale: 1.25, code: '> 2018', caption: 'Maintaining websites and tuning APIs' },
      { node: 'r2020', scale: 1.25, code: '> 2020', caption: 'Reusable Angular components at Emids' },
      { node: 'r2021', scale: 1.25, code: '> 2021', caption: 'ERP web application for Worldstar Holding, Dubai' },
      { node: 'skills', scale: 1.15, code: 'import *', caption: 'A full stack and design toolkit' },
      { node: 'projects', scale: 1.2, code: 'deploy()', caption: 'Web applications and websites, shipped' },
      { node: 'awards', scale: 1.3, code: 'unlock()', caption: 'Recognised for UI/UX design and delivery' },
      { node: 'contact', scale: 1.4, code: 'connect()', caption: 'Let’s build something — get in touch' },
    ],
  },

  seo: {
    description:
      'Full stack developer and UI/UX designer in Dubai with 10+ years in web development, working with Angular, JavaScript, PHP and RESTful APIs. Open to work and available immediately.',
  },
}

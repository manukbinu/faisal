/**
 * All of the site's content lives in this file.
 *
 * Edit the text here and every section updates; the components hold no text
 * about Faisal of their own. Everything below comes from his CV. Keep it that
 * way: add a fact only when it is true, and leave an optional field out rather
 * than guessing it.
 *
 * Keep this file plain data with no imports. vite.config.ts (page title and
 * link-preview tags) and scripts/make-og.mjs (preview image) read it too.
 */

export interface Fact {
  /** Shown large. A number in it ("15+", "2022") counts up when it scrolls into view. */
  value: string
  label: string
  /** Where the count-up starts. Defaults to 0. */
  countFrom?: number
}

export interface Language {
  name: string
  level: string
}

export type SkillGroupId = 'technical' | 'design' | 'web' | 'marketing' | 'project' | 'team'

export interface SkillGroup {
  id: SkillGroupId
  title: string
  items: string[]
}

export interface Job {
  company: string
  place: string
  /** First and last year. Use `null` as the end of a current role. */
  start: number
  end: number | null
  /** Job title. The CV gives none, so it stays out until Faisal supplies it. */
  role?: string
  /** Marks UAE experience with a tag. */
  uae?: boolean
  bullets: string[]
  tech: string[]
}

export type WorkKind = 'app' | 'website' | 'cms'

export interface WorkItem {
  kind: WorkKind
  title: string
  context: string
  period: string
  description: string
  tags: string[]
  /** Optional link to the live project. */
  url?: string
  /** Optional screenshot: a file name in public/, for example "erp.png". */
  image?: string
}

export interface Award {
  title: string
  org: string
  year?: number
  detail: string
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
  place?: string
  years: string
}

export interface Profile {
  name: string
  initials: string
  headline: string
  pitch: string
  location: string
  city: string
  countryCode: string
  /** Set to false once he has a job: the pill, tile and wording change. */
  openToWork: boolean
  availability: string
  /** Left out on purpose. Add a line such as "Employment visa" to show it. */
  visa?: string
  contact: {
    email: string
    /** Shown as written; links use its digits. */
    phone: string
    /** Add `number` (digits only, with country code) if WhatsApp uses another number. */
    whatsapp: { greeting: string; number?: string }
    linkedin: string
    /** File name of the CV inside public/. */
    cv: string
  }
  facts: Fact[]
  about: string[]
  languages: Language[]
  extras: { drivingLicence?: string; travel?: string; noticePeriod?: string }
  skills: SkillGroup[]
  experienceIntro: string
  experience: Job[]
  workIntro: string
  work: WorkItem[]
  awards: Award[]
  certifications: Certification[]
  education: Education[]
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

export const profile: Profile = {
  name: 'Muhammed Faisal',
  initials: 'MF',
  headline: 'Front-End Developer & UI/UX Designer',
  pitch:
    'I design and build responsive web interfaces, from Angular applications and REST API integrations to WordPress websites.',
  location: 'Dubai, United Arab Emirates',
  city: 'Dubai',
  countryCode: 'AE',

  openToWork: true,
  availability: 'Available immediately',

  contact: {
    email: 'faisalnijas@gmail.com',
    phone: '+971 50 842 2325',
    whatsapp: {
      greeting: 'Hi Faisal, I saw your portfolio and would like to talk about an opportunity.',
    },
    linkedin: 'https://www.linkedin.com/in/muhammed-faisal-88383a119/',
    cv: 'Muhammed-Faisal-CV.pdf',
  },

  // Each number is taken from the CV's dates: first job in 2011, and the
  // Advansoft role in Dubai from 2014 to 2018.
  facts: [
    { value: '15+', label: 'Years in web development' },
    { value: '4', label: 'Years working in Dubai' },
    // A year should not count up from zero, so this one rolls from 2011, his first year of work.
    { value: '2022', label: 'Best UI/UX Designer award', countFrom: 2011 },
  ],

  about: [
    'I’m a front-end developer and UI/UX designer based in Dubai. My experience covers web development, digital solutions and project coordination, across both software development and digital marketing.',
    'I manage client relationships, coordinate technical teams and deliver projects efficiently, with solutions shaped around business objectives. My focus is on quality, client satisfaction and business growth.',
  ],

  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Hindi', level: 'Fluent' },
    { name: 'Malayalam', level: 'Native' },
    { name: 'Arabic', level: 'Read and write' },
  ],

  extras: {
    drivingLicence: 'UAE driving licence',
    travel: 'Willing to travel',
    noticePeriod: 'Immediate',
  },

  skills: [
    {
      id: 'technical',
      title: 'Technical expertise',
      // The CV's list, plus the tools it names inside the experience entries.
      items: [
        'HTML',
        'CSS',
        'SASS',
        'JavaScript',
        'Angular',
        'jQuery',
        'Bootstrap',
        'PHP',
        'WordPress',
        'MySQL',
        'RESTful APIs',
        'API Integration',
        'Database Management',
        'Git',
      ],
    },
    {
      id: 'design',
      title: 'UI/UX and design',
      items: [
        'User Interface Design',
        'User Experience Optimization',
        'Wireframing',
        'Prototyping',
        'Usability Improvement',
      ],
    },
    {
      id: 'web',
      title: 'Web development',
      items: [
        'Website Development',
        'Front-End Development',
        'Responsive Design',
        'Website Maintenance',
        'CMS Management',
      ],
    },
    {
      id: 'marketing',
      title: 'Digital marketing',
      items: [
        'SEO',
        'Social Media Management',
        'Digital Advertising',
        'Content Strategy',
        'Online Brand Development',
      ],
    },
    {
      id: 'project',
      title: 'Project management',
      items: [
        'Project Planning',
        'Task Coordination',
        'Timeline Management',
        'Quality Assurance',
        'Resource Coordination',
      ],
    },
    {
      id: 'team',
      title: 'Team collaboration',
      items: [
        'Cross-Functional Collaboration',
        'Team Coordination',
        'Problem-Solving',
        'Process Improvement',
        'Technical Documentation',
      ],
    },
  ],

  experienceIntro: 'Six companies in the UAE and India since 2011, newest first.',

  // Any order works here: the page sorts by start year.
  experience: [
    {
      company: ORG.ionob,
      place: 'Govt. Cyber Park, Calicut, Kerala, India',
      start: 2021,
      end: null,
      bullets: [
        'Build responsive user interfaces for an ERP web application for Worldstar Holding, Dubai, using Angular components and services.',
        'Integrate RESTful APIs so front-end applications and back-end services communicate seamlessly.',
        'Develop and maintain RESTful APIs that support application features and third-party integrations.',
        'Manage database operations, including data retrieval, updates and integration with back-end services.',
        'Troubleshoot and resolve technical issues to keep the application stable and reliable.',
        'Handle website updates, content changes and ongoing maintenance.',
      ],
      tech: ['Angular', 'RESTful APIs', 'API Integration'],
    },
    {
      company: ORG.emids,
      place: 'Bommanahalli, Bangalore, India',
      start: 2020,
      end: 2021,
      bullets: [
        'Maintained applications built with jQuery, HTML5, JavaScript, Angular and Bootstrap, with strong CSS and SASS.',
        'Created reusable Angular components, services and modules to improve maintainability.',
        'Worked with UI/UX designers to turn wireframes and design concepts into functional web pages.',
        'Integrated front-end interfaces with back-end APIs for seamless data communication.',
      ],
      tech: ['Angular', 'JavaScript', 'jQuery', 'HTML5', 'Bootstrap', 'CSS', 'SASS'],
    },
    {
      company: ORG.bten70,
      place: 'Thiruvalla, Pathanamthitta, Kerala, India',
      start: 2018,
      end: 2020,
      bullets: [
        'Maintained and updated existing websites to improve functionality, compatibility and performance.',
        'Optimized API performance and database queries to improve response times.',
        'Assisted in deploying web applications and resolving production issues.',
        'Used Git for version control, source code management and team collaboration.',
      ],
      tech: ['Git'],
    },
    {
      company: ORG.advansoft,
      place: 'Dubai World Trade Centre, Dubai, UAE',
      start: 2014,
      end: 2018,
      uae: true,
      bullets: [
        'Designed and developed the company website to establish a professional online presence, and received a company award for delivering it.',
        'Created responsive pages for a seamless experience across desktop, tablet and mobile.',
        'Implemented flexible layouts, media queries and responsive navigation components.',
        'Collaborated with cross-functional teams to deliver solutions aligned with organizational requirements.',
        'Troubleshot and resolved front-end issues to improve performance and reliability.',
      ],
      tech: ['Responsive Design', 'Flexible Layouts', 'Media Queries'],
    },
    {
      company: ORG.ipix,
      place: 'KINFRA Techno Park, Kakkanchery, Kozhikode, Kerala, India',
      start: 2012,
      end: 2014,
      bullets: [
        'Developed responsive WordPress websites using themes, plugins and custom code.',
        'Built and maintained websites with WordPress, PHP, HTML, CSS, JavaScript and MySQL.',
        'Supported website testing and debugging to identify and resolve technical issues.',
      ],
      tech: ['WordPress', 'PHP', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    },
    {
      company: ORG.channelsoftech,
      place: 'Seshadripuram, Bangalore, India',
      start: 2011,
      end: 2012,
      bullets: [
        'Customized website designs, layouts and features to meet business needs.',
        'Integrated website forms and interactive elements to improve user engagement.',
        'Updated website content, images and layouts to keep them accurate and consistent.',
        'Worked with senior developers to complete website development tasks.',
      ],
      tech: [],
    },
  ],

  workIntro: 'Three projects from the roles above.',

  // Add `url` (live link) or `image` (file in public/) to a card when they exist.
  work: [
    {
      kind: 'app',
      title: 'ERP web application',
      context: `Worldstar Holding, Dubai · at ${ORG.ionob}`,
      period: '2021 – Present',
      description:
        'Responsive user interfaces for an ERP web application, built from Angular components and services and integrated with back-end APIs.',
      tags: ['Angular', 'RESTful APIs', 'Responsive UI'],
    },
    {
      kind: 'website',
      title: `${ORG.advansoft} company website`,
      context: `${ORG.advansoft}, Dubai`,
      period: '2014 – 2018',
      description:
        'Designed and developed the company website to establish a professional online presence, with responsive pages for desktop, tablet and mobile. Its delivery earned a company award.',
      tags: ['Web Design', 'Responsive Design', 'Front-End Development'],
    },
    {
      kind: 'cms',
      title: 'WordPress websites',
      context: `${ORG.ipix}, Kozhikode`,
      period: '2012 – 2014',
      description:
        'Responsive WordPress websites built with themes, plugins and custom code, then developed and maintained with PHP, HTML, CSS, JavaScript and MySQL.',
      tags: ['WordPress', 'PHP', 'MySQL'],
    },
  ],

  awards: [
    {
      title: 'Best UI/UX Designer',
      org: ORG.ionob,
      year: 2022,
      detail:
        'In recognition of design excellence and contributions to user interface and user experience design.',
    },
    {
      title: 'Award for delivering the company website',
      org: `${ORG.advansoft}, Dubai`,
      detail: 'For successfully completing and delivering the company website.',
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
      topics:
        'JavaScript fundamentals, functions, arrays, objects, algorithms and data structures.',
    },
  ],

  education: [
    {
      title: 'Bachelor in Computer Science',
      school: 'University of Calicut',
      place: 'Kerala, India',
      years: '2008 – 2011',
    },
    {
      title: 'Higher Secondary Education',
      school: 'Board of Kerala',
      years: '2005 – 2007',
    },
  ],

  seo: {
    description:
      'Front-end developer and UI/UX designer in Dubai with 15+ years in web development, working with Angular, JavaScript and responsive design. Open to work and available immediately.',
  },
}

import type { PortfolioContent } from '../types/portfolio'

export const portfolioEn: PortfolioContent = {
  language: 'en',
  meta: {
    title: 'Alejandro Espartal — Full-Stack Web Developer',
    description:
      'Professional portfolio and CV of Alejandro Espartal Morollón, a full-stack web developer specializing in Angular, React, Java, and Node.js.',
  },
  nav: {
    navigationLabel: 'Main navigation',
    skipToContent: 'Skip to content',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Technology',
    education: 'Education',
    contact: 'Contact',
    download: 'Download CV (PDF)',
    language: 'Language',
  },
  hero: {
    eyebrow: 'Professional portfolio · Valencia, Spain',
    name: 'Alejandro Espartal Morollón',
    role: 'Full-Stack Web Developer',
    location: 'Valencia, Spain · Remote / Hybrid',
    summary:
      'Over six years designing, building, and modernizing enterprise web applications and public-sector portals. Specialized in Angular, React, Java, and Node.js, with a strong foundation in systems administration and security.',
    email: 'espartal94@gmail.com',
    emailLabel: 'Email',
    copyEmail: 'Copy email',
    copiedEmail: 'Email copied',
    copyEmailFailed: 'Could not copy. You can select the email address.',
    githubLabel: 'View GitHub profile',
    linkedinLabel: 'View LinkedIn profile',
  },
  experience: {
    eyebrow: 'Career',
    title: 'Professional experience',
    company: 'Nunsys',
    location: 'Valencia, Spain',
    currentRole: 'Full-Stack Web Developer',
    currentPeriod: 'January 2021 — Present',
    internshipRole: 'Web Developer · DAW Internship',
    internshipPeriod: 'October 2020 — January 2021',
    internshipDetail: '400 hours',
    impactLabel: 'Areas of impact',
    blocks: [
      {
        title: 'Legacy system modernization and public sector',
        highlights: [
          'Designed and built Angular web frontends from scratch for regional e-publication and document-management systems. Decoupled presentation through Java REST APIs while maintaining compatibility with legacy JSP modules.',
          'Built advanced data-visualization screens, dynamic report builders, and school-transport planning systems with Angular and Java Spring Boot on SQL Server, MySQL, and PostgreSQL.',
          'Delivered ongoing improvements, accessibility work, and support for high-traffic public portals on Java/JSP enterprise architectures, preserving the integrity of forms and administrative workflows.',
        ],
      },
      {
        title: 'Modular web platforms and dashboards',
        highlights: [
          'Designed and implemented a centralized hub for technical tools, access permissions, and navigation across internal application suites, combining a modular React interface with a high-performance Node.js REST API built with Fastify.',
          'Refactored and developed monitoring and operational analytics platforms for large-scale retail, building React interfaces connected to Node.js services using Express.',
        ],
      },
      {
        title: 'Enterprise and industrial solutions',
        highlights: [
          'Developed and maintained Angular and Java Spring Boot applications for industrial, manufacturing, education, and food sectors, including shop-floor traceability, augmented-reality-supported packaging management, and product customization.',
        ],
      },
    ],
    previousTitle: 'Earlier systems and support internships',
    previous: [
      {
        organization: 'Organization (name withheld)',
        role: 'Intern',
        period: 'May 2018',
        location: 'Paterna, Valencia',
      },
      {
        organization: 'Organization (name withheld)',
        role: 'Helpdesk Technician · ASIR internship',
        period: 'March 2016 — June 2016',
        location: 'Valencia',
        detail: '400 hours',
      },
      {
        organization: 'Organization (name withheld)',
        role: 'IT Systems and Networking Technician · SMR internship',
        period: 'March 2012 — June 2012',
        location: 'Valencia',
        detail: '380 hours',
      },
    ],
  },
  projects: {
    eyebrow: 'Independent work',
    title: 'Selected projects',
    description:
      'Personal and open-source projects that show architecture, technical choices, and areas of exploration.',
    caseStudyLabel: 'Case study',
    architectureLabel: 'Architecture',
    decisionsLabel: 'Technical decisions',
    stackLabel: 'Stack',
    items: [
      {
        name: 'WarGame',
        category: '4X space strategy game',
        summary:
          'A TypeScript monorepo for a space strategy game featuring 3D orbital rendering.',
        architecture:
          'A monorepo combining a React and Three.js interface, Fastify services, and PostgreSQL persistence with Sequelize; database workers are decoupled from the interactive application.',
        technicalDecisions: [
          'Database workers separated from the interactive experience.',
          '3D orbital rendering with Three.js.',
          'More than 65 end-to-end tests with Playwright.',
        ],
        stack: [
          'TypeScript',
          'React',
          'Three.js',
          'Fastify',
          'PostgreSQL',
          'Sequelize',
          'Playwright',
        ],
        proof: '65+ E2E tests',
      },
      {
        name: 'Nebula',
        category: 'Self-hosted media streaming',
        summary:
          'A personal media-streaming server with hardware-accelerated transcoding.',
        architecture:
          'A Node.js application using Fastify, SQLite storage, and FFmpeg for media processing.',
        technicalDecisions: [
          'Self-hosted deployment as a personal server.',
          'Hardware-accelerated transcoding with NVENC.',
        ],
        stack: ['Node.js', 'Fastify', 'SQLite', 'FFmpeg', 'NVENC'],
      },
      {
        name: 'pdf2quiz',
        category: 'Open-source tool',
        summary:
          'An application that extracts technical quizzes from PDFs for certification practice in the browser.',
        architecture:
          'A Python processing tool with a React interface for taking practice tests in the browser.',
        technicalDecisions: [
          'A practice workflow available directly in the browser.',
          'Technical quiz material extracted from PDF files.',
        ],
        stack: ['Python', 'React'],
      },
    ],
  },
  skills: {
    eyebrow: 'Expertise',
    title: 'Technical stack',
    groups: [
      {
        domain: 'Frontend',
        skills: [
          'Angular',
          'React',
          'TypeScript',
          'JavaScript (ES6+)',
          'HTML5',
          'CSS3 / SASS',
          'Tailwind CSS',
          'JSP',
        ],
      },
      {
        domain: 'Backend and APIs',
        skills: [
          'Java',
          'Spring Boot',
          'Java EE',
          'Node.js',
          'Fastify',
          'Express',
          'RESTful API design',
          'WebSockets',
        ],
      },
      {
        domain: 'Databases',
        skills: [
          'PostgreSQL',
          'SQL Server',
          'MySQL',
          'SQLite',
          'Relational modeling',
          'Query optimization',
        ],
      },
      {
        domain: 'DevOps, observability, and systems',
        skills: [
          'Git · GitHub, GitLab, Azure Repos',
          'Azure DevOps',
          'Docker',
          'Loki',
          'Playwright',
          'Systems administration',
          'Information security',
          'SOLID principles',
          'Scrum / Kanban',
        ],
      },
    ],
  },
  education: {
    eyebrow: 'Learning',
    title: 'Education and further training',
    items: [
      {
        title: 'Higher Vocational Diploma in Web Application Development (DAW)',
        institution: 'CIPFP Ausiàs March',
        period: '2018 — 2020',
      },
      {
        title: 'Professional Certificate in Information Security (IFCT0109)',
        institution: 'CIPFP Ausiàs March',
        period: '2017 — 2018',
      },
      {
        title:
          'Higher Vocational Diploma in Networked Computer Systems Administration (ASIR)',
        institution: 'IES Serpis',
        period: '2014 — 2016',
      },
      {
        title: 'Vocational Diploma in Microcomputer Systems and Networking (SMR)',
        institution: 'IES Serpis',
        period: '2010 — 2012',
      },
      {
        title: 'Full-Stack Bootcamp',
        institution: 'Nunsys',
        period: 'Further training',
      },
      {
        title: 'Specialized training in Cloud and AI',
        institution:
          'Microsoft Learn · Completed official learning paths in Azure fundamentals and development with AI-assisted tools',
        period: 'Further training',
      },
    ],
  },
  languages: {
    eyebrow: 'Communication',
    title: 'Languages',
    items: [
      { name: 'Spanish', level: 'Native' },
      {
        name: 'English',
        level: 'Technical reading and professional documentation',
      },
    ],
  },
  contact: {
    eyebrow: 'Get in touch',
    title: 'Discuss an opportunity?',
    description:
      'If you are looking for experience in enterprise web applications, system modernization, or full-stack development, feel free to email me directly.',
    emailAction: 'Send an email',
    copied: 'Email copied to clipboard',
  },
  labels: {
    present: 'Present',
    professionalExperience: 'Professional experience',
    technicalPractice: 'Training internship',
    hours: 'hours',
    openLink: 'Open link',
    backToTop: 'Back to top',
  },
  footer: {
    statement: 'Full-Stack Web Developer · Valencia, Spain',
    copyright: 'Professional content based on the CV provided.',
  },
}

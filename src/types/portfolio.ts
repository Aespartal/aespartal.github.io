export type Language = 'es' | 'en'

export interface ImpactBlock {
  title: string
  highlights: string[]
}

export interface PreviousExperience {
  organization: string
  role: string
  period: string
  location: string
  detail?: string
}

export interface Project {
  name: string
  category: string
  summary: string
  architecture: string
  technicalDecisions: string[]
  stack: string[]
  proof?: string
}

export interface SkillGroup {
  domain: string
  skills: string[]
}

export interface EducationItem {
  title: string
  institution: string
  period: string
}

export interface LanguageItem {
  name: string
  level: string
}

export interface PortfolioContent {
  language: Language
  meta: {
    title: string
    description: string
  }
  nav: {
    navigationLabel: string
    skipToContent: string
    experience: string
    projects: string
    skills: string
    education: string
    contact: string
    download: string
    language: string
  }
  hero: {
    eyebrow: string
    name: string
    role: string
    location: string
    summary: string
    email: string
    emailLabel: string
    copyEmail: string
    copiedEmail: string
    copyEmailFailed: string
    githubLabel: string
    linkedinLabel: string
  }
  experience: {
    eyebrow: string
    title: string
    company: string
    location: string
    currentRole: string
    currentPeriod: string
    internshipRole: string
    internshipPeriod: string
    internshipDetail: string
    impactLabel: string
    blocks: ImpactBlock[]
    previousTitle: string
    previous: PreviousExperience[]
  }
  projects: {
    eyebrow: string
    title: string
    description: string
    caseStudyLabel: string
    architectureLabel: string
    decisionsLabel: string
    stackLabel: string
    items: Project[]
  }
  skills: {
    eyebrow: string
    title: string
    groups: SkillGroup[]
  }
  education: {
    eyebrow: string
    title: string
    items: EducationItem[]
  }
  languages: {
    eyebrow: string
    title: string
    items: LanguageItem[]
  }
  contact: {
    eyebrow: string
    title: string
    description: string
    emailAction: string
    copied: string
  }
  labels: {
    present: string
    professionalExperience: string
    technicalPractice: string
    hours: string
    openLink: string
    backToTop: string
  }
  footer: {
    statement: string
    copyright: string
  }
}

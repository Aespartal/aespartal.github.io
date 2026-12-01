import type { PortfolioContent } from '../types/portfolio'

export const portfolioEs: PortfolioContent = {
  language: 'es',
  meta: {
    title: 'Alejandro Espartal — Desarrollador Web Full Stack',
    description:
      'Portfolio profesional y CV de Alejandro Espartal Morollón, desarrollador web full stack especializado en Angular, React, Java y Node.js.',
  },
  nav: {
    navigationLabel: 'Navegación principal',
    skipToContent: 'Saltar al contenido',
    experience: 'Experiencia',
    projects: 'Proyectos',
    skills: 'Tecnologías',
    education: 'Formación',
    contact: 'Contacto',
    download: 'Descargar CV (PDF)',
    language: 'Idioma',
  },
  hero: {
    eyebrow: 'Portfolio profesional · Valencia, España',
    name: 'Alejandro Espartal Morollón',
    role: 'Desarrollador Web Full Stack',
    location: 'Valencia, España · Remoto / Híbrido',
    summary:
      'Más de seis años diseñando, desarrollando y modernizando aplicaciones web empresariales y portales para el sector público. Especializado en Angular, React, Java y Node.js, con una base sólida en sistemas y seguridad.',
    email: 'espartal94@gmail.com',
    emailLabel: 'Correo electrónico',
    copyEmail: 'Copiar correo',
    copiedEmail: 'Correo copiado',
    copyEmailFailed: 'No se pudo copiar. Puedes seleccionar el correo.',
    githubLabel: 'Ver perfil de GitHub',
    linkedinLabel: 'Ver perfil de LinkedIn',
  },
  experience: {
    eyebrow: 'Trayectoria',
    title: 'Experiencia profesional',
    company: 'Nunsys',
    location: 'Valencia, España',
    currentRole: 'Desarrollador Web Full Stack',
    currentPeriod: 'Enero 2021 — Actualidad',
    internshipRole: 'Programador Web · Prácticas FCT (DAW)',
    internshipPeriod: 'Octubre 2020 — Enero 2021',
    internshipDetail: '400 horas',
    impactLabel: 'Áreas de impacto',
    blocks: [
      {
        title: 'Modernización de sistemas legados y sector público',
        highlights: [
          'Diseño e implementación desde cero de frontales web en Angular para sistemas corporativos de publicación electrónica y gestión documental del ámbito autonómico. Desacoplamiento de la presentación mediante APIs REST en Java, manteniendo compatibilidad con módulos JSP.',
          'Desarrollo de visualización avanzada de datos, configuradores de informes dinámicos y sistemas de planificación de transporte escolar con Angular y Java Spring Boot sobre SQL Server, MySQL y PostgreSQL.',
          'Mantenimiento evolutivo, accesibilidad y soporte de portales públicos de alta concurrencia bajo arquitecturas Java/JSP, cuidando la integridad de formularios y flujos administrativos.',
        ],
      },
      {
        title: 'Plataformas web modulares y cuadros de mando',
        highlights: [
          'Diseño e implementación de un hub de herramientas técnicas con gestión de permisos y navegación para suites internas: interfaz modular en React y API REST de alto rendimiento en Node.js con Fastify.',
          'Refactorización y desarrollo de plataformas de monitorización y analítica operativa para gran distribución, con interfaces React conectadas a servicios Node.js con Express.',
        ],
      },
      {
        title: 'Soluciones empresariales e industriales',
        highlights: [
          'Desarrollo y mantenimiento de aplicaciones con Angular y Java Spring Boot para los sectores industrial, manufacturero, educativo y alimentario: trazabilidad en planta, gestión de empaquetado con soporte de realidad aumentada y personalización de productos.',
        ],
      },
    ],
    previousTitle: 'Prácticas previas en sistemas y soporte',
    previous: [
      {
        organization: 'Organización (nombre omitido)',
        role: 'Empleado en prácticas',
        period: 'Mayo 2018',
        location: 'Paterna, Valencia',
      },
      {
        organization: 'Organización (nombre omitido)',
        role: 'Técnico Helpdesk · Prácticas CFGS ASIR',
        period: 'Marzo 2016 — Junio 2016',
        location: 'Valencia',
        detail: '400 horas',
      },
      {
        organization: 'Organización (nombre omitido)',
        role: 'Técnico en Sistemas Microinformáticos y Redes · Prácticas CFGM SMR',
        period: 'Marzo 2012 — Junio 2012',
        location: 'Valencia',
        detail: '380 horas',
      },
    ],
  },
  projects: {
    eyebrow: 'Trabajo independiente',
    title: 'Proyectos destacados',
    description:
      'Proyectos personales y open source que muestran decisiones de arquitectura, herramientas y áreas de exploración.',
    caseStudyLabel: 'Caso de estudio',
    architectureLabel: 'Arquitectura',
    decisionsLabel: 'Decisiones técnicas',
    stackLabel: 'Stack',
    items: [
      {
        name: 'WarGame',
        category: 'Juego de estrategia espacial 4X',
        summary:
          'Monorepo en TypeScript para un juego de estrategia espacial con renderizado orbital 3D.',
        architecture:
          'Monorepo con interfaz React y Three.js, servicios Fastify y persistencia PostgreSQL con Sequelize; workers desacoplados para tareas de base de datos.',
        technicalDecisions: [
          'Separación de workers de base de datos respecto a la experiencia interactiva.',
          'Renderizado orbital 3D con Three.js.',
          'Más de 65 pruebas end-to-end con Playwright.',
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
        proof: '65+ pruebas E2E',
      },
      {
        name: 'Nebula',
        category: 'Streaming multimedia autoalojado',
        summary:
          'Servidor personal de streaming multimedia con transcodificación acelerada por hardware.',
        architecture:
          'Aplicación de Node.js con Fastify, almacenamiento SQLite y FFmpeg para el procesamiento multimedia.',
        technicalDecisions: [
          'Despliegue autoalojado como servidor personal.',
          'Transcodificación acelerada por hardware con NVENC.',
        ],
        stack: ['Node.js', 'Fastify', 'SQLite', 'FFmpeg', 'NVENC'],
      },
      {
        name: 'pdf2quiz',
        category: 'Herramienta open source',
        summary:
          'Aplicación para extraer cuestionarios técnicos desde PDF y practicar simulacros de certificación en el navegador.',
        architecture:
          'Herramienta con procesamiento en Python e interfaz en React para completar las pruebas en el navegador.',
        technicalDecisions: [
          'Flujo de práctica accesible directamente desde el navegador.',
          'Extracción del material de cuestionarios técnicos desde archivos PDF.',
        ],
        stack: ['Python', 'React'],
      },
    ],
  },
  skills: {
    eyebrow: 'Especialidades',
    title: 'Stack técnico',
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
        domain: 'Backend y APIs',
        skills: [
          'Java',
          'Spring Boot',
          'Java EE',
          'Node.js',
          'Fastify',
          'Express',
          'APIs RESTful',
          'WebSockets',
        ],
      },
      {
        domain: 'Bases de datos',
        skills: [
          'PostgreSQL',
          'SQL Server',
          'MySQL',
          'SQLite',
          'Modelado relacional',
          'Optimización de consultas',
        ],
      },
      {
        domain: 'DevOps, observabilidad y sistemas',
        skills: [
          'Git · GitHub, GitLab, Azure Repos',
          'Azure DevOps',
          'Docker',
          'Loki',
          'Playwright',
          'Administración de sistemas',
          'Seguridad informática',
          'Principios SOLID',
          'Scrum / Kanban',
        ],
      },
    ],
  },
  education: {
    eyebrow: 'Aprendizaje',
    title: 'Formación académica y complementaria',
    items: [
      {
        title: 'CFGS en Desarrollo de Aplicaciones Web (DAW)',
        institution: 'CIPFP Ausiàs March',
        period: '2018 — 2020',
      },
      {
        title: 'Certificado de Profesionalidad en Seguridad Informática (IFCT0109)',
        institution: 'CIPFP Ausiàs March',
        period: '2017 — 2018',
      },
      {
        title: 'CFGS en Administración de Sistemas Informáticos en Red (ASIR)',
        institution: 'IES Serpis',
        period: '2014 — 2016',
      },
      {
        title: 'CFGM en Sistemas Microinformáticos y Redes (SMR)',
        institution: 'IES Serpis',
        period: '2010 — 2012',
      },
      {
        title: 'Bootcamp Full Stack',
        institution: 'Nunsys',
        period: 'Formación complementaria',
      },
      {
        title: 'Formación especializada en Cloud e IA',
        institution:
          'Microsoft Learn · Itinerarios oficiales sobre fundamentos de Azure y desarrollo con herramientas de IA asistida',
        period: 'Formación complementaria',
      },
    ],
  },
  languages: {
    eyebrow: 'Comunicación',
    title: 'Idiomas',
    items: [
      { name: 'Español', level: 'Nativo' },
      {
        name: 'Inglés',
        level: 'Lectura técnica y documentación profesional',
      },
    ],
  },
  contact: {
    eyebrow: 'Hablemos',
    title: '¿Comentamos una oportunidad?',
    description:
      'Si buscas experiencia en aplicaciones web empresariales, modernización de sistemas o desarrollo full stack, puedes escribirme directamente.',
    emailAction: 'Escribir por correo',
    copied: 'Correo copiado al portapapeles',
  },
  labels: {
    present: 'Actualidad',
    professionalExperience: 'Experiencia profesional',
    technicalPractice: 'Prácticas formativas',
    hours: 'horas',
    openLink: 'Abrir enlace',
    backToTop: 'Volver arriba',
  },
  footer: {
    statement: 'Desarrollador Web Full Stack · Valencia, España',
    copyright: 'Contenido profesional basado en el CV facilitado.',
  },
}

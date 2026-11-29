import type { UiStrings, TranslationData } from './LanguageContext'

export const ui: UiStrings = {
  skipLink: 'Saltar al contenido',
  nav: {
    switchLang: 'Cambiar a inglés',
    openMenu: 'Abrir menú',
    mainNav: 'Principal',
    mobileNav: 'Móvil',
    lightMode: 'Activar modo claro',
    darkMode: 'Activar modo oscuro',
  },
  hero: {
    portfolio: 'Portfolio profesional',
    contact: 'Contactar',
    viewExperience: 'Ver experiencia',
  },
  about: {
    title: 'Perfil profesional',
    focus: 'Enfoque y valores',
    quickSummary: 'Resumen rápido',
  },
  skills: {
    title: 'Skills técnicas',
    description: 'Stack y herramientas de desarrollo full stack: frontend, backend, integración, analítica y calidad de código.',
    softSkills: 'Soft skills',
  },
  experience: {
    title: 'Experiencia profesional',
    description: 'Roles recientes donde combino frontend, backend, datos y automatización.',
  },
  projects: {
    title: 'Proyectos',
    description: 'Sitios y plataformas en los que trabajo, publicados o próximos a salir a producción.',
    production: 'En producción',
    soon: 'Próximamente',
    visit: 'Visitar sitio',
  },
  education: {
    title: 'Educación',
    description: 'Formación formal que complementa la práctica en proyectos reales y certificaciones.',
    certifications: 'Certificaciones',
  },
  contact: {
    title: 'Contacto',
    description: '¿Tienes un proyecto o una oportunidad? Escríbeme por el canal que prefieras.',
    email: 'Email',
    phone: 'Teléfono',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: {
    credit: '© {year} {name}. Hecho con React y Tailwind CSS.',
  },
  downloadCv: {
    button: 'Descargar CV',
    summary: 'Resumen',
    technicalSkills: 'Habilidades Técnicas',
    softSkills: 'Soft Skills',
    education: 'Formación',
    certifications: 'Certificaciones',
  },
  consent: {
    label: 'Preferencias de cookies',
    message: 'Uso cookies de analítica para entender cómo se usa este sitio y mejorarlo. Puedes aceptarlas o rechazarlas.',
    accept: 'Aceptar',
    reject: 'Rechazar',
  },
  seo: {
    websiteName: 'Jennifer Arabel | Full Stack Developer',
  },
}

export const data: TranslationData = {
  summary: [
    'Full Stack Developer con experiencia en React, Angular, Node.js, TypeScript y arquitectura de microfrontends, enfocada en construir aplicaciones escalables, mantenibles y alineadas a buenas prácticas.',
    'Integro herramientas de IA (Spec-Driven Development) en mi flujo de trabajo diario para optimizar el desarrollo, automatizar tareas y mejorar la productividad.',
    'Además cuento con experiencia en desarrollo de interfaces modernas, integración de APIs REST y trabajo en entornos ágiles (Scrum), aplicando buenas prácticas y principios de Clean Code y SOLID.',
  ],
  experience: [
    {
      role: 'Full Stack Developer',
      company: 'PM7 Group',
      period: 'Agosto 2026 – Actualidad',
      highlights: [
        'Desarrollo y mantenimiento del sitio web corporativo y de nuevos proyectos web para la industria del pesaje, con interfaces modernas y altamente responsivas usando React 19, TypeScript, Tailwind CSS v4, Framer Motion y Lenis (smooth scroll).',
        'SEO técnico con react-helmet-async para la gestión dinámica de títulos y meta tags, y datos estructurados con JSON-LD.',
        'Backend en Laravel consumido como API para la gestión segura y eficiente del formulario de contacto corporativo.',
        'Administración de infraestructura web y despliegues en servidores por SSH: creación y configuración de subdominios, DNS, correos y redirecciones en cPanel.',
        'Analítica web y pauta digital con Google Tag Manager, GA4, Microsoft Clarity (mapas de calor y grabaciones) y píxeles de conversión.',
        'Diseño, configuración y seguimiento de campañas en Google Ads, vinculando el rendimiento de los anuncios con las métricas de conversión del sitio.',
      ],
      geoSummary:
        'Desarrollo el sitio corporativo y proyectos web de PM7 Group con React 19, TypeScript y Tailwind CSS v4, un backend Laravel para el formulario de contacto, SEO técnico, analítica (GTM, GA4, Clarity) y despliegues por SSH en cPanel.',
    },
    {
      role: 'Frontend Developer',
      company: 'Moby Digital',
      period: 'Junio 2025 – Agosto 2026',
      modality: 'Remoto · part-time hasta nov. 2025, luego full-time',
      highlights: [
        'Desarrollo de aplicaciones bajo arquitectura de microfrontends con React, Angular y Single-SPA.',
        'Interfaces responsivas y reutilizables con HTML5, CSS3, TypeScript, Bootstrap, Tailwind CSS y Angular Material.',
        'Integración de APIs REST con gestión clara de datos y comunicación con backend.',
        'Buenas prácticas (Clean Code, SOLID) para mejorar la mantenibilidad del código.',
        'Trabajo colaborativo en equipos ágiles bajo Scrum (dailies, planning, retrospectivas).',
        'Control de versiones con Git, GitFlow y Bitbucket.',
      ],
      geoSummary:
        'Desarrollé aplicaciones con microfrontends usando React, Angular y Single-SPA. Integré APIs REST, apliqué Clean Code y SOLID, y trabajé bajo Scrum.',
    },
    {
      role: 'Data Analyst',
      company: 'Andesmar',
      period: 'Mayo 2025 – Mayo 2026',
      modality: 'Presencial full-time hasta nov. 2025 · remoto part-time desde dic. 2025',
      highlights: [
        'Recolección y análisis de datos operativos para optimización de rutas y estrategias de pricing.',
        'Procesamiento de datos históricos y actuales para la toma de decisiones estratégicas.',
        'Generación de reportes y visualizaciones de métricas clave.',
        'Soporte a plataformas digitales y gestión de información.',
      ],
      geoSummary:
        'Analicé datos operativos para optimizar rutas y estrategias de pricing en el sector de transporte. Generé reportes y visualizaciones para la toma de decisiones estratégicas.',
    },
    {
      role: 'Chatbot Developer',
      company: 'Moby Digital',
      period: 'Febrero 2026',
      highlights: [
        'Chatbot de atención al cliente con n8n.',
        'Flujos automatizados para notificaciones por email, WhatsApp y llamadas.',
        'Integración con base de datos de clientes para personalizar comunicaciones y acciones automáticas.',
        'Workflows basados en eventos y reglas de negocio multicanal.',
        'Optimización de procesos de contacto con clientes mediante automatización.',
      ],
      geoSummary:
        'Desarrollé chatbots de atención al cliente con n8n e integré flujos automatizados multicanal (email, WhatsApp y llamadas) con bases de datos de clientes.',
    },
  ],
  projects: [
    {
      name: 'PM7 Group',
      url: 'https://pm7group.net',
      image: '/projects/pm7.webp',
      imageAlt: 'Página de inicio del sitio de PM7 Group con una planta industrial de pesaje',
      status: 'production',
      kind: 'Sitio corporativo',
      description: 'Sitio de PM7 Group, integrador de automatización industrial, con API propia para el formulario de contacto.',
      stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Laravel', 'GTM / GA4'],
      highlights: [
        'SEO técnico, prerender y JSON-LD.',
        'API Laravel con reCAPTCHA v3 y analítica de conversión.',
      ],
    },
    {
      name: 'Moritt Hermanos',
      url: 'https://moritthermanos.com',
      image: '/projects/moritt.webp',
      imageAlt: 'Página de inicio del sitio de Moritt Hermanos con una obra de construcción industrial',
      status: 'soon',
      kind: 'Sitio corporativo',
      description: 'Sitio de construcción y soluciones industriales, con formulario de cotización. Próximo a producción.',
      stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Laravel', 'Playwright'],
      highlights: [
        'Una página por solución, con animaciones y SEO.',
        'Tests unitarios (Vitest) y end-to-end con accesibilidad (Playwright + axe).',
      ],
    },
    {
      name: 'MobyLearn',
      url: 'https://learn.mobydigital.com/login/index.php',
      image: '/projects/mobylearn.webp',
      imageAlt: 'Pantalla de inicio de sesión de MobyLearn, la plataforma de aprendizaje de Moby Digital',
      status: 'production',
      kind: 'Plataforma de aprendizaje',
      description: 'Plataforma de aprendizaje interna de Moby Digital, sobre Moodle.',
      stack: ['Moodle', 'OAuth 2', 'LMS'],
      highlights: ['Configuración, diseño y autenticación (OAuth 2) desde el inicio del desarrollo.'],
    },
  ],
  skillGroups: [
    { label: 'Lenguajes', items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
    { label: 'Frameworks y librerías', items: ['React', 'Angular'] },
    { label: 'Estilos y UI', items: ['Tailwind CSS', 'Bootstrap', 'PrimeNG', 'Angular Material', 'DaisyUI'] },
    { label: 'Backend y datos', items: ['Node.js', 'Laravel', 'Java', 'Spring Boot', 'MySQL', 'JPA', 'Hibernate'] },
    { label: 'Arquitectura e integración', items: ['Microfrontends', 'Single-SPA', 'REST APIs'] },
    {
      label: 'Analítica y SEO',
      items: ['Google Tag Manager', 'GA4', 'Microsoft Clarity', 'Google Ads', 'SEO técnico (JSON-LD)'],
    },
    {
      label: 'Herramientas y metodologías',
      items: ['Git', 'GitFlow', 'Bitbucket', 'Postman', 'DBeaver', 'Trello', 'n8n', 'SSH / cPanel', 'Scrum', 'Kanban'],
    },
    {
      label: 'IA y automatización',
      items: ['Claude (Anthropic)', 'ChatGPT (OpenAI)', 'Google Gemini', 'GitHub Copilot', 'Spec-Driven Development'],
    },
  ],
  education: [
    { degree: 'Técnico Superior en Desarrollo de Software', institution: 'IES Manuel Belgrano 9-008', period: '2023 – 2025' },
    { degree: 'English B2', institution: 'A.M.I.C.A.N.A', period: '2012 – 2017' },
  ],
  certifications: [
    'Vibe Coding desde Cero (Udemy, Mayo 2026)',
    'Drupal for Beginners (Udemy, Febrero 2026)',
    'Angular: De Cero a Experto (Udemy, Noviembre 2025)',
    'Principios SOLID y Clean Code (Udemy, Junio 2025)',
    'Git+GitHub: Todo un sistema de control de versiones de cero (Udemy, Junio 2025)',
    'Introducción a Power BI (Santander | Open Academy, Junio 2025)',
    'Bases de Datos con SQL (Platzi, Abril 2025)',
    'TypeScript: Tipos avanzados y funciones (Platzi, Abril 2024)',
    'Git y GitHub (Oracle + Alura LATAM, Febrero 2024)',
  ],
  softSkills: [
    'Trabajo en equipo',
    'Comunicación efectiva',
    'Adaptabilidad',
    'Resolución de problemas',
    'Aprendizaje continuo',
  ],
  navLinks: [
    { id: 'inicio', label: 'Inicio' },
    { id: 'sobre-mi', label: 'Perfil' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'habilidades', label: 'Skills' },
    { id: 'formacion', label: 'Formación' },
    { id: 'contacto', label: 'Contacto' },
  ],
  aboutBullets: [
    'Full stack: React y Angular en el frontend, Node.js y Laravel en el backend',
    'Microfrontends, Single-SPA con React y Angular',
    'SEO técnico y analítica web (GTM, GA4, Clarity)',
    'Metodologías Ágiles (Scrum)',
  ],
  faq: [
    {
      question: '¿Quién es Jennifer Arabel?',
      answer:
        'Full Stack Developer con experiencia en React, Angular, Node.js, TypeScript y arquitectura de microfrontends, enfocada en construir aplicaciones escalables, mantenibles y alineadas a buenas prácticas. Integra herramientas de IA (Spec-Driven Development) en su flujo de trabajo diario para optimizar el desarrollo, automatizar tareas y mejorar la productividad.',
    },
    {
      question: '¿Qué tecnologías domina Jennifer Arabel?',
      answer:
        'JavaScript, TypeScript, HTML5, CSS3, React, Angular, Tailwind CSS, Bootstrap, PrimeNG, Angular Material, DaisyUI, Node.js, Laravel, Java, Spring Boot, MySQL, JPA, Hibernate, Microfrontends, Single-SPA, REST APIs, Google Tag Manager, GA4, Microsoft Clarity, Git, GitFlow, Bitbucket, Postman, DBeaver, Trello, n8n, Scrum, Kanban.',
    },
    {
      question: '¿Dónde trabaja Jennifer Arabel actualmente?',
      answer:
        'Full Stack Developer en PM7 Group (Agosto 2026 – Actualidad). Desarrolla el sitio corporativo y nuevos proyectos web con React 19, TypeScript y Tailwind CSS v4, un backend Laravel consumido como API, SEO técnico, analítica web (GTM, GA4, Clarity) y despliegues por SSH en cPanel.',
    },
    {
      question: '¿Qué experiencia laboral tiene Jennifer Arabel?',
      answer:
        'Full Stack Developer en PM7 Group: sitio corporativo con React 19, backend Laravel, SEO técnico, analítica y despliegues. Frontend Developer en Moby Digital (Junio 2025 – Agosto 2026): microfrontends con React, Angular y Single-SPA, APIs REST, Clean Code, SOLID y Scrum. Data Analyst en Andesmar: análisis de datos operativos para optimizar rutas y estrategias de pricing. Chatbot Developer en Moby Digital: chatbots de atención al cliente con n8n y flujos automatizados multicanal.',
    },
    {
      question: '¿Qué certificaciones tiene Jennifer Arabel?',
      answer:
        'Vibe Coding desde Cero (Udemy, Mayo 2026), Drupal for Beginners (Udemy, Febrero 2026), Angular: De Cero a Experto (Udemy, Noviembre 2025), Principios SOLID y Clean Code (Udemy, Junio 2025), Git+GitHub: Todo un sistema de control de versiones de cero (Udemy, Junio 2025), Introducción a Power BI (Santander | Open Academy, Junio 2025), Bases de Datos con SQL (Platzi, Abril 2025), TypeScript: Tipos avanzados y funciones (Platzi, Abril 2024), Git y GitHub (Oracle + Alura LATAM, Febrero 2024).',
    },
    {
      question: '¿Dónde está ubicada Jennifer Arabel?',
      answer: 'Curicó, Chile.',
    },
    {
      question: '¿Qué estudió Jennifer Arabel?',
      answer:
        'Técnico Superior en Desarrollo de Software en IES Manuel Belgrano 9-008 (2023 – 2025), English B2 en A.M.I.C.A.N.A (2012 – 2017).',
    },
    {
      question: '¿Cuáles son las habilidades blandas de Jennifer Arabel?',
      answer:
        'Trabajo en equipo, Comunicación efectiva, Adaptabilidad, Resolución de problemas, Aprendizaje continuo.',
    },
    {
      question: '¿Jennifer Arabel está disponible para trabajar?',
      answer:
        'Sí, Jennifer Arabel está abierta a nuevas oportunidades laborales como Full Stack o Frontend Developer, tanto en modalidad remota como híbrida en Chile. Puede contactarla en jennifer.arabel@gmail.com o mediante su perfil de LinkedIn.',
    },
    {
      question: '¿Jennifer Arabel trabaja de forma remota?',
      answer:
        'Sí, Jennifer tiene experiencia trabajando en equipos distribuidos y acepta posiciones remotas o híbridas. Está ubicada en Curicó, Chile.',
    },
    {
      question: '¿Qué tipo de proyectos busca Jennifer Arabel?',
      answer:
        'Proyectos de desarrollo full stack o frontend con React o Angular y backends en Node.js o Laravel, preferentemente con arquitecturas modernas como microfrontends o SPA, equipos ágiles y buenas prácticas de ingeniería de software.',
    },
  ],
}

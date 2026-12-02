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
    available: 'Disponible para nuevas oportunidades',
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
    description: 'Sitios y plataformas en los que he trabajado, hoy en producción.',
    production: 'En producción',
    soon: 'Próximamente',
    visit: 'Visitar sitio',
    code: 'Ver código',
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
    whatsapp: 'WhatsApp',
    whatsappCta: 'Escríbeme por WhatsApp',
    whatsappMessage: 'Hola Jennifer, vi tu portafolio y me gustaría conversar contigo.',
    availabilityTitle: 'Disponible para nuevas oportunidades',
    availability: 'Presencial o híbrido en la Región del Maule, híbrido en Santiago o 100 % remoto.',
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
    'Full Stack Developer con experiencia en React, Angular y TypeScript en el frontend, Laravel y Node.js en el backend, y .NET para aplicaciones de escritorio, enfocada en construir sitios y aplicaciones escalables, mantenibles y alineados a buenas prácticas.',
    'Combino el desarrollo con datos y marketing digital: análisis con Power BI y MicroStrategy, SEO técnico y GEO, y medición de conversiones con GTM, GA4, Microsoft Clarity y Google Ads.',
    'Integro la IA en mi trabajo diario, desde Spec-Driven Development hasta equipos de agentes de Claude que automatizan procesos comerciales, y trabajo en equipos ágiles (Scrum) aplicando Clean Code y SOLID.',
  ],
  experience: [
    {
      role: 'Full Stack Developer',
      company: 'PM7 Group',
      period: 'Agosto 2026 – Actualidad',
      highlights: [
        'Sitio corporativo (pm7group.net) y nuevos proyectos web con React 19, TypeScript, Tailwind CSS v4 y Framer Motion, con pruebas en Vitest y React Testing Library.',
        'Desarrollo de un software de pesaje de escritorio para Windows con WPF y .NET 10.',
        'Prospección comercial B2B con IA: junto a un equipo de agentes de Claude, consumo de la base de datos de Apollo para identificar contactos corporativos y enviarles correos personalizados.',
        'Backend en Laravel como API REST para el formulario de contacto; despliegues por SSH y cPanel (subdominios, DNS y correos).',
        'SEO técnico (react-helmet-async, JSON-LD, sitemap, Search Console) y medición de conversiones con GTM, GA4, Microsoft Clarity y Google Ads.',
      ],
      geoSummary:
        'En PM7 Group desarrollo el sitio corporativo con React 19 y TypeScript, desarrollo un software de pesaje en WPF y .NET 10, y participo en un sistema de prospección B2B con agentes de Claude y datos de Apollo, además de SEO técnico, analítica y despliegues.',
    },
    {
      role: 'Full Stack Developer',
      company: 'Moritt Hermanos',
      period: 'Octubre 2026',
      modality: 'Freelance',
      highlights: [
        'Desarrollo del sitio corporativo moritthermanos.com, ya en producción, con React 19, TypeScript y Tailwind CSS v4: una página por solución, animaciones y SEO.',
        'Formulario de cotización conectado a una API en Laravel, protegido con reCAPTCHA v3.',
        'Calidad: pruebas unitarias con Vitest y end-to-end con Playwright (navegación, formulario y versión móvil).',
      ],
      geoSummary:
        'Desarrollé el sitio corporativo de Moritt Hermanos (en producción) con React 19, TypeScript, Tailwind CSS v4 y una API Laravel para cotizaciones, con pruebas en Vitest y Playwright.',
    },
    {
      role: 'Frontend Developer',
      company: 'Moby Digital',
      period: 'Junio 2025 – Agosto 2026',
      modality: 'Remoto · part-time hasta nov. 2025, luego full-time',
      highlights: [
        'Aplicaciones con arquitectura de microfrontends en React, Angular y Single-SPA, con interfaces responsivas (TypeScript, Tailwind CSS, Bootstrap, Angular Material) e integración de APIs REST.',
        'Mantenimiento del sitio corporativo de la empresa (mobydigital.com).',
        'Cliente del sector bancario: rebranding completo del sitio de Payway (payway.com.ar) y mantenimiento de New Pay y Banelco. Formularios, landings y FAQs con HTML, CSS, JavaScript y Drupal, integrados con Salesforce, con medición en GTM y GA4 y optimización SEO y GEO.',
        'Chatbot de atención al cliente con n8n (feb. 2026): flujos automáticos por email, WhatsApp y llamadas, conectados a la base de clientes.',
        'Trabajo en equipo bajo Scrum con Clean Code, SOLID, Git, GitFlow y Bitbucket.',
      ],
      geoSummary:
        'En Moby Digital desarrollé microfrontends con React, Angular y Single-SPA, mantuve el sitio corporativo, trabajé en el sitio de Payway (Drupal, Salesforce, GTM, GA4, SEO y GEO) y creé un chatbot con n8n.',
    },
    {
      role: 'Data Analyst',
      company: 'Andesmar',
      period: 'Mayo 2025 – Mayo 2026',
      modality: 'Presencial full-time hasta nov. 2025 · remoto part-time desde dic. 2025',
      highlights: [
        'Análisis de datos operativos para optimizar rutas y estrategias de pricing, con Excel (nivel intermedio), Power BI y MicroStrategy.',
        'Gestión de información operativa en Betterez, el SaaS de transporte y logística de la empresa.',
        'Reportes y visualizaciones de métricas clave para la toma de decisiones.',
        'Tareas de frontend en turismoandesmar.com: cambios y nuevas secciones con HTML y CSS sobre el gestor de contenidos DNN.',
      ],
      geoSummary:
        'En Andesmar analicé datos operativos para optimizar rutas y pricing con Excel, Power BI, MicroStrategy y Betterez, y mantuve el sitio turismoandesmar.com con HTML, CSS y DNN.',
    },
  ],
  projects: [
    {
      name: 'PM7 Group',
      url: 'https://pm7.vercel.app',
      repo: 'https://github.com/JenniArabel/pm7-group-web',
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
      url: 'https://moritt.vercel.app',
      repo: 'https://github.com/JenniArabel/moritt-hermanos-web',
      image: '/projects/moritt.webp',
      imageAlt: 'Página de inicio del sitio de Moritt Hermanos con una obra de construcción industrial',
      status: 'production',
      kind: 'Sitio corporativo',
      description: 'Sitio de construcción y soluciones industriales, con formulario de cotización.',
      stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Laravel', 'Playwright'],
      highlights: [
        'Una página por solución, con animaciones y SEO.',
        'Tests unitarios (Vitest) y end-to-end (Playwright).',
      ],
    },
    {
      name: 'Amigo Secreto',
      url: 'https://amigo-secreto-deseos.vercel.app',
      image: '/projects/amigo-secreto.webp',
      imageAlt: 'Formulario de la lista de deseos de Amigo Secreto con luces navideñas y botones para compartir por WhatsApp o como imagen',
      status: 'production',
      kind: 'App web · proyecto personal',
      description: 'App gratuita para crear la lista de deseos del amigo secreto y compartirla por WhatsApp, como imagen PNG o como texto, sin registro.',
      stack: ['HTML', 'CSS', 'JavaScript', 'Canvas API', 'Vercel'],
      highlights: [
        'Diseño mobile first, sin build ni base de datos: el borrador se guarda en el navegador.',
        'SEO y GEO: Open Graph, JSON-LD (WebApplication, HowTo, FAQPage), sitemap y llms.txt.',
      ],
    },
    {
      name: 'Payway',
      url: 'https://www.payway.com.ar/vende-con-payway/',
      image: '/projects/payway.png',
      imageAlt: 'Landing "Vendé con Payway" con un formulario para pedir una terminal de pago',
      status: 'production',
      kind: 'Sitio corporativo · sector bancario',
      description: 'Sitio de Payway, plataforma de pagos de Argentina, en el que trabajé desde Moby Digital para un cliente del sector bancario.',
      stack: ['Drupal', 'HTML', 'CSS', 'JavaScript', 'Salesforce', 'GTM / GA4'],
      highlights: [
        'Participación en el rebranding completo del sitio de Payway.',
        'Mantenimiento de los sitios de New Pay y Banelco.',
        'Formularios y landings conectados a Salesforce, con medición en GTM y GA4 y optimización SEO y GEO.',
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
    { label: 'Backend y datos', items: ['Node.js', 'Laravel', 'Java', 'Spring Boot', 'MySQL', 'JPA', 'Hibernate', '.NET 10', 'WPF'] },
    { label: 'Análisis de datos', items: ['Power BI', 'MicroStrategy', 'Excel (intermedio)', 'Apollo'] },
    { label: 'CMS y plataformas', items: ['Drupal', 'DNN', 'Moodle', 'Salesforce', 'Betterez'] },
    { label: 'Arquitectura e integración', items: ['Microfrontends', 'Single-SPA', 'REST APIs'] },
    {
      label: 'Analítica y SEO',
      items: ['Google Tag Manager', 'GA4', 'Microsoft Clarity', 'Google Ads', 'SEO técnico (JSON-LD)', 'GEO'],
    },
    {
      label: 'Herramientas y metodologías',
      items: ['Git', 'GitFlow', 'Bitbucket', 'Postman', 'DBeaver', 'Trello', 'n8n', 'SSH / cPanel', 'Scrum', 'Kanban'],
    },
    {
      label: 'IA y automatización',
      items: ['Claude (Anthropic)', 'ChatGPT (OpenAI)', 'Google Gemini', 'GitHub Copilot', 'Agentes de IA', 'Spec-Driven Development'],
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
    'Full stack: React y Angular en el frontend; Laravel, Node.js y .NET en el backend',
    'Microfrontends con Single-SPA, React y Angular',
    'SEO técnico, GEO y analítica web (GTM, GA4, Clarity, Google Ads)',
    'Análisis de datos con Power BI y MicroStrategy',
    'IA aplicada: agentes de Claude y Spec-Driven Development',
  ],
  faq: [
    {
      question: '¿Quién es Jennifer Arabel?',
      answer:
        'Full Stack Developer con experiencia en React, Angular y TypeScript en el frontend, Laravel y Node.js en el backend, y .NET para aplicaciones de escritorio, enfocada en construir sitios y aplicaciones escalables, mantenibles y alineados a buenas prácticas. Integra herramientas de IA (Spec-Driven Development) en su flujo de trabajo diario para optimizar el desarrollo, automatizar tareas y mejorar la productividad.',
    },
    {
      question: '¿Qué tecnologías domina Jennifer Arabel?',
      answer:
        'JavaScript, TypeScript, HTML5, CSS3, React, Angular, Tailwind CSS, Bootstrap, PrimeNG, Angular Material, DaisyUI, Node.js, Laravel, Java, Spring Boot, MySQL, JPA, Hibernate, Microfrontends, Single-SPA, REST APIs, Google Tag Manager, GA4, Microsoft Clarity, Google Ads, Power BI, MicroStrategy, Excel, Drupal, DNN, Salesforce, .NET 10, WPF, Git, GitFlow, Bitbucket, Postman, DBeaver, Trello, n8n, Scrum, Kanban.',
    },
    {
      question: '¿Dónde trabaja Jennifer Arabel actualmente?',
      answer:
        'Full Stack Developer en PM7 Group (Agosto 2026 – Actualidad). Desarrolla el sitio corporativo con React 19, TypeScript, Tailwind CSS v4 y Laravel, un software de pesaje para Windows con WPF y .NET 10, y participa en un sistema de prospección B2B con agentes de Claude y datos de Apollo.',
    },
    {
      question: '¿Qué experiencia laboral tiene Jennifer Arabel?',
      answer:
        'Full Stack Developer en PM7 Group (desde agosto 2026): sitio corporativo, software de pesaje (WPF, .NET 10) y prospección B2B con agentes de Claude. Full Stack Developer freelance para Moritt Hermanos (Octubre 2026): sitio corporativo con React 19 y API Laravel. Frontend Developer en Moby Digital (Junio 2025 – Agosto 2026): microfrontends con React, Angular y Single-SPA, sitio corporativo, sitio de Payway para un cliente bancario (Drupal, Salesforce, GTM, GA4) y un chatbot con n8n. Data Analyst en Andesmar (Mayo 2025 – Mayo 2026): análisis de rutas y pricing con Excel, Power BI, MicroStrategy y Betterez, y frontend en turismoandesmar.com con DNN.',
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
        'Sí, Jennifer Arabel está abierta a nuevas oportunidades laborales como Full Stack o Frontend Developer, y en roles de analítica web, datos o marketing digital, tanto en modalidad remota como híbrida en Chile. Puede contactarla en jennifer.arabel@gmail.com o mediante su perfil de LinkedIn.',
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

import type { UiStrings, TranslationData } from './LanguageContext'

export const ui: UiStrings = {
  skipLink: 'Skip to content',
  nav: {
    switchLang: 'Switch to Spanish',
    openMenu: 'Open menu',
    mainNav: 'Main',
    mobileNav: 'Mobile',
    lightMode: 'Switch to light mode',
    darkMode: 'Switch to dark mode',
  },
  hero: {
    portfolio: 'Professional Portfolio',
    contact: 'Contact',
    viewExperience: 'View Experience',
  },
  about: {
    title: 'Professional Profile',
    focus: 'Approach & Values',
    quickSummary: 'Quick Summary',
  },
  skills: {
    title: 'Technical Skills',
    description: 'Full stack tooling: frontend, backend, integration, analytics and code quality.',
    softSkills: 'Soft Skills',
  },
  experience: {
    title: 'Professional Experience',
    description: 'Recent roles where I combine frontend, backend, data, and automation.',
  },
  projects: {
    title: 'Projects',
    description: 'Sites and platforms I work on, live or about to launch.',
    production: 'Live',
    soon: 'Coming soon',
    visit: 'Visit site',
  },
  education: {
    title: 'Education',
    description: 'Formal education complemented by hands-on projects and certifications.',
    certifications: 'Certifications',
  },
  contact: {
    title: 'Contact',
    description: 'Have a project or opportunity? Reach out through your preferred channel.',
    email: 'Email',
    phone: 'Phone',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: {
    credit: '© {year} {name}. Built with React and Tailwind CSS.',
  },
  downloadCv: {
    button: 'Download CV',
    summary: 'Summary',
    technicalSkills: 'Technical Skills',
    softSkills: 'Soft Skills',
    education: 'Education',
    certifications: 'Certifications',
  },
  consent: {
    label: 'Cookie preferences',
    message: 'I use analytics cookies to understand how this site is used and to improve it. You can accept or reject them.',
    accept: 'Accept',
    reject: 'Reject',
  },
  seo: {
    websiteName: 'Jennifer Arabel | Full Stack Developer',
  },
}

export const data: TranslationData = {
  summary: [
    'Full Stack Developer with experience in React, Angular, Node.js, TypeScript and microfrontends architecture, focused on building scalable, maintainable applications aligned with best practices.',
    'I integrate AI tools (Spec-Driven Development) into my daily workflow to optimize development, automate tasks and improve productivity.',
    'I also have experience in modern UI development, REST API integration and agile environments (Scrum), applying best practices and Clean Code and SOLID principles.',
  ],
  experience: [
    {
      role: 'Full Stack Developer',
      company: 'PM7 Group',
      period: 'August 2026 – Present',
      highlights: [
        'Development and maintenance of the corporate website and new web projects for the weighing industry, building modern, highly responsive interfaces with React 19, TypeScript, Tailwind CSS v4, Framer Motion and Lenis (smooth scroll).',
        'Technical SEO with react-helmet-async for dynamic titles and meta tags, plus structured data with JSON-LD.',
        'Laravel backend consumed as an API for secure and efficient handling of the corporate contact form.',
        'Web infrastructure administration and server deployments over SSH: subdomain creation and setup, DNS, email and redirects in cPanel.',
        'Web analytics and digital advertising with Google Tag Manager, GA4, Microsoft Clarity (heatmaps and session recordings) and conversion pixels.',
        'Design, setup and monitoring of Google Ads campaigns, linking ad performance with the site\'s conversion metrics.',
      ],
      geoSummary:
        'Build PM7 Group\'s corporate website and web projects with React 19, TypeScript and Tailwind CSS v4, a Laravel backend for the contact form, technical SEO, analytics (GTM, GA4, Clarity) and SSH deployments on cPanel.',
    },
    {
      role: 'Frontend Developer',
      company: 'Moby Digital',
      period: 'June 2025 – August 2026',
      modality: 'Remote · part-time until Nov 2025, then full-time',
      highlights: [
        'Application development under microfrontends architecture with React, Angular and Single-SPA.',
        'Responsive and reusable interfaces with HTML5, CSS3, TypeScript, Bootstrap, Tailwind CSS and Angular Material.',
        'REST API integration with clear data management and backend communication.',
        'Best practices (Clean Code, SOLID) to improve code maintainability.',
        'Collaborative work in agile teams under Scrum (dailies, planning, retrospectives).',
        'Version control with Git, GitFlow and Bitbucket.',
      ],
      geoSummary:
        'Developed applications with microfrontends using React, Angular and Single-SPA. Integrated REST APIs, applied Clean Code and SOLID, and worked under Scrum.',
    },
    {
      role: 'Data Analyst',
      company: 'Andesmar',
      period: 'May 2025 – May 2026',
      modality: 'On-site full-time until Nov 2025 · remote part-time from Dec 2025',
      highlights: [
        'Collection and analysis of operational data for route optimization and pricing strategies.',
        'Processing of historical and current data for strategic decision-making.',
        'Generation of reports and visualizations of key metrics.',
        'Support for digital platforms and information management.',
      ],
      geoSummary:
        'Analyzed operational data to optimize routes and pricing strategies in the transportation sector. Generated reports and visualizations for strategic decision-making.',
    },
    {
      role: 'Chatbot Developer',
      company: 'Moby Digital',
      period: 'February 2026',
      highlights: [
        'Customer service chatbot with n8n.',
        'Automated flows for email, WhatsApp and call notifications.',
        'Integration with customer database to personalize communications and automatic actions.',
        'Event-based and multi-channel business rule workflows.',
        'Optimization of customer contact processes through automation.',
      ],
      geoSummary:
        'Developed customer service chatbots with n8n and integrated multi-channel automated flows (email, WhatsApp, and calls) with customer databases.',
    },
  ],
  projects: [
    {
      name: 'PM7 Group',
      url: 'https://pm7group.net',
      image: '/projects/pm7.webp',
      imageAlt: 'PM7 Group website home page showing an industrial weighing plant',
      status: 'production',
      kind: 'Corporate website',
      description: 'Website for PM7 Group, an industrial automation integrator, with its own API for the contact form.',
      stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Laravel', 'GTM / GA4'],
      highlights: [
        'Technical SEO, prerendering and JSON-LD.',
        'Laravel API with reCAPTCHA v3 and conversion analytics.',
      ],
    },
    {
      name: 'Moritt Hermanos',
      url: 'https://moritthermanos.com',
      image: '/projects/moritt.webp',
      imageAlt: 'Moritt Hermanos website home page showing an industrial construction site',
      status: 'soon',
      kind: 'Corporate website',
      description: 'Construction and industrial solutions website, with a quote request form. About to go live.',
      stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Laravel', 'Playwright'],
      highlights: [
        'One page per solution, with animations and SEO.',
        'Unit tests (Vitest) and end-to-end with accessibility (Playwright + axe).',
      ],
    },
    {
      name: 'MobyLearn',
      url: 'https://learn.mobydigital.com/login/index.php',
      image: '/projects/mobylearn.webp',
      imageAlt: 'MobyLearn sign-in screen, the learning platform of Moby Digital',
      status: 'production',
      kind: 'Learning platform',
      description: "Moby Digital's internal learning platform, built on Moodle.",
      stack: ['Moodle', 'OAuth 2', 'LMS'],
      highlights: ['Setup, design and authentication (OAuth 2) from the start of development.'],
    },
  ],
  skillGroups: [
    { label: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
    { label: 'Frameworks & Libraries', items: ['React', 'Angular'] },
    { label: 'Styling & UI', items: ['Tailwind CSS', 'Bootstrap', 'PrimeNG', 'Angular Material', 'DaisyUI'] },
    { label: 'Backend & Data', items: ['Node.js', 'Laravel', 'Java', 'Spring Boot', 'MySQL', 'JPA', 'Hibernate'] },
    { label: 'Architecture & Integration', items: ['Microfrontends', 'Single-SPA', 'REST APIs'] },
    {
      label: 'Analytics & SEO',
      items: ['Google Tag Manager', 'GA4', 'Microsoft Clarity', 'Google Ads', 'Technical SEO (JSON-LD)'],
    },
    {
      label: 'Tools & Methodologies',
      items: ['Git', 'GitFlow', 'Bitbucket', 'Postman', 'DBeaver', 'Trello', 'n8n', 'SSH / cPanel', 'Scrum', 'Kanban'],
    },
    {
      label: 'AI & Automation',
      items: ['Claude (Anthropic)', 'ChatGPT (OpenAI)', 'Google Gemini', 'GitHub Copilot', 'Spec-Driven Development'],
    },
  ],
  education: [
    { degree: 'Higher Technician in Software Development', institution: 'IES Manuel Belgrano 9-008', period: '2023 – 2025' },
    { degree: 'English B2', institution: 'A.M.I.C.A.N.A', period: '2012 – 2017' },
  ],
  certifications: [
    'Vibe Coding from Scratch (Udemy, May 2026)',
    'Drupal for Beginners (Udemy, February 2026)',
    'Angular: From Zero to Expert (Udemy, November 2025)',
    'SOLID Principles and Clean Code (Udemy, June 2025)',
    'Git+GitHub: A Complete Version Control System from Scratch (Udemy, June 2025)',
    'Introduction to Power BI (Santander | Open Academy, June 2025)',
    'SQL Databases (Platzi, April 2025)',
    'TypeScript: Advanced Types and Functions (Platzi, April 2024)',
    'Git and GitHub (Oracle + Alura LATAM, February 2024)',
  ],
  softSkills: [
    'Teamwork',
    'Effective Communication',
    'Adaptability',
    'Problem Solving',
    'Continuous Learning',
  ],
  navLinks: [
    { id: 'inicio', label: 'Home' },
    { id: 'sobre-mi', label: 'About' },
    { id: 'experiencia', label: 'Experience' },
    { id: 'proyectos', label: 'Projects' },
    { id: 'habilidades', label: 'Skills' },
    { id: 'formacion', label: 'Education' },
    { id: 'contacto', label: 'Contact' },
  ],
  aboutBullets: [
    'Full stack: React and Angular on the frontend, Node.js and Laravel on the backend',
    'Microfrontends, Single-SPA with React and Angular',
    'Technical SEO and web analytics (GTM, GA4, Clarity)',
    'Agile Methodologies (Scrum)',
  ],
  faq: [
    {
      question: 'Who is Jennifer Arabel?',
      answer:
        'Full Stack Developer with experience in React, Angular, Node.js, TypeScript and microfrontends architecture, focused on building scalable, maintainable applications aligned with best practices. She integrates AI tools (Spec-Driven Development) into her daily workflow to optimize development, automate tasks and improve productivity.',
    },
    {
      question: 'What technologies does Jennifer Arabel master?',
      answer:
        'JavaScript, TypeScript, HTML5, CSS3, React, Angular, Tailwind CSS, Bootstrap, PrimeNG, Angular Material, DaisyUI, Node.js, Laravel, Java, Spring Boot, MySQL, JPA, Hibernate, Microfrontends, Single-SPA, REST APIs, Google Tag Manager, GA4, Microsoft Clarity, Git, GitFlow, Bitbucket, Postman, DBeaver, Trello, n8n, Scrum, Kanban.',
    },
    {
      question: 'Where does Jennifer Arabel currently work?',
      answer:
        'Full Stack Developer at PM7 Group (August 2026 – Present). She builds the corporate website and new web projects with React 19, TypeScript and Tailwind CSS v4, a Laravel backend consumed as an API, technical SEO, web analytics (GTM, GA4, Clarity) and SSH deployments on cPanel.',
    },
    {
      question: 'What work experience does Jennifer Arabel have?',
      answer:
        'Full Stack Developer at PM7 Group: corporate website with React 19, Laravel backend, technical SEO, analytics and deployments. Frontend Developer at Moby Digital (June 2025 – August 2026): microfrontends with React, Angular and Single-SPA, REST APIs, Clean Code, SOLID and Scrum. Data Analyst at Andesmar: analysis of operational data to optimize routes and pricing strategies. Chatbot Developer at Moby Digital: customer service chatbots with n8n and multi-channel automated flows.',
    },
    {
      question: 'What certifications does Jennifer Arabel have?',
      answer:
        'Vibe Coding from Scratch (Udemy, May 2026), Drupal for Beginners (Udemy, February 2026), Angular: From Zero to Expert (Udemy, November 2025), SOLID Principles and Clean Code (Udemy, June 2025), Git+GitHub: A Complete Version Control System from Scratch (Udemy, June 2025), Introduction to Power BI (Santander | Open Academy, June 2025), SQL Databases (Platzi, April 2025), TypeScript: Advanced Types and Functions (Platzi, April 2024), Git and GitHub (Oracle + Alura LATAM, February 2024).',
    },
    {
      question: 'Where is Jennifer Arabel located?',
      answer: 'Curicó, Chile.',
    },
    {
      question: 'What did Jennifer Arabel study?',
      answer:
        'Higher Technician in Software Development at IES Manuel Belgrano 9-008 (2023 – 2025), English B2 at A.M.I.C.A.N.A (2012 – 2017).',
    },
    {
      question: 'What are Jennifer Arabel\'s soft skills?',
      answer: 'Teamwork, Effective Communication, Adaptability, Problem Solving, Continuous Learning.',
    },
    {
      question: 'Is Jennifer Arabel available for hire?',
      answer:
        'Yes, Jennifer Arabel is open to new opportunities as a Full Stack or Frontend Developer, both remote and hybrid positions in Chile or internationally. Contact her at jennifer.arabel@gmail.com or via LinkedIn.',
    },
    {
      question: 'Does Jennifer Arabel work remotely?',
      answer:
        'Yes, Jennifer has experience working with distributed teams and is available for remote or hybrid positions. She is based in Curicó, Chile.',
    },
    {
      question: 'What kind of projects is Jennifer Arabel looking for?',
      answer:
        'Full stack or frontend development projects with React or Angular and Node.js or Laravel backends, preferably with modern architectures such as microfrontends or SPA, agile teams, and software engineering best practices.',
    },
  ],
}

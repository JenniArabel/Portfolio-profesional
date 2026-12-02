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
    available: 'Open to new opportunities',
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
    description: "Sites and platforms I've worked on, all live today.",
    production: 'Live',
    soon: 'Coming soon',
    visit: 'Visit site',
    code: 'View code',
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
    whatsapp: 'WhatsApp',
    whatsappCta: 'Message me on WhatsApp',
    whatsappMessage: 'Hi Jennifer, I saw your portfolio and would like to talk with you.',
    availabilityTitle: 'Open to new opportunities',
    availability: 'On-site or hybrid in the Maule Region (Chile), hybrid in Santiago, or fully remote.',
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
    'Full Stack Developer with experience in React, Angular and TypeScript on the frontend, Laravel and Node.js on the backend, and .NET for desktop applications, focused on building scalable, maintainable websites and applications aligned with best practices.',
    'I combine development with data and digital marketing: analysis with Power BI and MicroStrategy, technical SEO and GEO, and conversion tracking with GTM, GA4, Microsoft Clarity and Google Ads.',
    'I use AI in my daily work, from Spec-Driven Development to teams of Claude agents that automate sales processes, and I work in agile teams (Scrum) applying Clean Code and SOLID.',
  ],
  experience: [
    {
      role: 'Full Stack Developer',
      company: 'PM7 Group',
      period: 'August 2026 – Present',
      highlights: [
        'Corporate website (pm7group.net) and new web projects with React 19, TypeScript, Tailwind CSS v4 and Framer Motion, tested with Vitest and React Testing Library.',
        'Development of Windows desktop weighing software with WPF and .NET 10.',
        'AI-powered B2B prospecting: working with a team of Claude agents that consumes the Apollo database to find corporate contacts and send them personalized emails.',
        'Laravel backend as a REST API for the contact form; deployments over SSH and cPanel (subdomains, DNS and email).',
        'Technical SEO (react-helmet-async, JSON-LD, sitemap, Search Console) and conversion tracking with GTM, GA4, Microsoft Clarity and Google Ads.',
      ],
      geoSummary:
        'At PM7 Group I build the corporate website with React 19 and TypeScript, build weighing software with WPF and .NET 10, and contribute to a B2B prospecting system with Claude agents and Apollo data, plus technical SEO, analytics and deployments.',
    },
    {
      role: 'Full Stack Developer',
      company: 'Moritt Hermanos',
      period: 'October 2026',
      modality: 'Freelance',
      highlights: [
        'Built the corporate website moritthermanos.com, now live, with React 19, TypeScript and Tailwind CSS v4: one page per solution, animations and SEO.',
        'Quote request form connected to a Laravel API, protected with reCAPTCHA v3.',
        'Quality: unit tests with Vitest and end-to-end tests with Playwright (navigation, form and mobile).',
      ],
      geoSummary:
        'Built the Moritt Hermanos corporate website (live) with React 19, TypeScript, Tailwind CSS v4 and a Laravel quote API, tested with Vitest and Playwright.',
    },
    {
      role: 'Frontend Developer',
      company: 'Moby Digital',
      period: 'June 2025 – August 2026',
      modality: 'Remote · part-time until Nov 2025, then full-time',
      highlights: [
        'Microfrontend applications with React, Angular and Single-SPA, with responsive interfaces (TypeScript, Tailwind CSS, Bootstrap, Angular Material) and REST API integration.',
        'Maintenance of the company website (mobydigital.com).',
        'Banking-sector client: full rebranding of the Payway website (payway.com.ar) and maintenance of New Pay and Banelco. Forms, landing pages and FAQs with HTML, CSS, JavaScript and Drupal, integrated with Salesforce, with GTM and GA4 tracking and SEO and GEO optimization.',
        'Customer service chatbot with n8n (Feb 2026): automated email, WhatsApp and call flows connected to the customer database.',
        'Scrum teamwork with Clean Code, SOLID, Git, GitFlow and Bitbucket.',
      ],
      geoSummary:
        'At Moby Digital I built microfrontends with React, Angular and Single-SPA, maintained the company website, worked on the Payway website (Drupal, Salesforce, GTM, GA4, SEO and GEO) and built an n8n chatbot.',
    },
    {
      role: 'Data Analyst',
      company: 'Andesmar',
      period: 'May 2025 – May 2026',
      modality: 'On-site full-time until Nov 2025 · remote part-time from Dec 2025',
      highlights: [
        'Analysis of operational data to optimize routes and pricing strategies, using Excel (intermediate), Power BI and MicroStrategy.',
        "Management of operational data in Betterez, the company's transportation and logistics SaaS.",
        'Reports and visualizations of key metrics for decision-making.',
        'Frontend work on turismoandesmar.com: changes and new sections with HTML and CSS on the DNN content management system.',
      ],
      geoSummary:
        'At Andesmar I analyzed operational data to optimize routes and pricing with Excel, Power BI, MicroStrategy and Betterez, and maintained turismoandesmar.com with HTML, CSS and DNN.',
    },
  ],
  projects: [
    {
      name: 'PM7 Group',
      url: 'https://pm7.vercel.app',
      repo: 'https://github.com/JenniArabel/pm7-group-web',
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
      url: 'https://moritt.vercel.app',
      repo: 'https://github.com/JenniArabel/moritt-hermanos-web',
      image: '/projects/moritt.webp',
      imageAlt: 'Moritt Hermanos website home page showing an industrial construction site',
      status: 'production',
      kind: 'Corporate website',
      description: 'Construction and industrial solutions website, with a quote request form.',
      stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Laravel', 'Playwright'],
      highlights: [
        'One page per solution, with animations and SEO.',
        'Unit tests (Vitest) and end-to-end tests (Playwright).',
      ],
    },
    {
      name: 'Amigo Secreto',
      url: 'https://amigo-secreto-deseos.vercel.app',
      image: '/projects/amigo-secreto.webp',
      imageAlt: 'Amigo Secreto wish list form with Christmas lights and buttons to share via WhatsApp or as an image',
      status: 'production',
      kind: 'Web app · personal project',
      description: 'Free app to create a Secret Santa wish list and share it via WhatsApp, as a PNG image or as text, with no sign-up.',
      stack: ['HTML', 'CSS', 'JavaScript', 'Canvas API', 'Vercel'],
      highlights: [
        'Mobile-first design with no build step or database: drafts are saved in the browser.',
        'SEO and GEO: Open Graph, JSON-LD (WebApplication, HowTo, FAQPage), sitemap and llms.txt.',
      ],
    },
    {
      name: 'Payway',
      url: 'https://www.payway.com.ar/vende-con-payway/',
      image: '/projects/payway.png',
      imageAlt: 'Payway "Sell with Payway" landing page with a form to request a payment terminal',
      status: 'production',
      kind: 'Corporate website · banking sector',
      description: 'Website of Payway, an Argentine payments platform, which I worked on at Moby Digital for a banking-sector client.',
      stack: ['Drupal', 'HTML', 'CSS', 'JavaScript', 'Salesforce', 'GTM / GA4'],
      highlights: [
        'Took part in the full rebranding of the Payway website.',
        'Maintenance of the New Pay and Banelco websites.',
        'Forms and landing pages connected to Salesforce, with GTM and GA4 tracking and SEO and GEO optimization.',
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
    { label: 'Backend & Data', items: ['Node.js', 'Laravel', 'Java', 'Spring Boot', 'MySQL', 'JPA', 'Hibernate', '.NET 10', 'WPF'] },
    { label: 'Data Analysis', items: ['Power BI', 'MicroStrategy', 'Excel (intermediate)', 'Apollo'] },
    { label: 'CMS & Platforms', items: ['Drupal', 'DNN', 'Moodle', 'Salesforce', 'Betterez'] },
    { label: 'Architecture & Integration', items: ['Microfrontends', 'Single-SPA', 'REST APIs'] },
    {
      label: 'Analytics & SEO',
      items: ['Google Tag Manager', 'GA4', 'Microsoft Clarity', 'Google Ads', 'Technical SEO (JSON-LD)', 'GEO'],
    },
    {
      label: 'Tools & Methodologies',
      items: ['Git', 'GitFlow', 'Bitbucket', 'Postman', 'DBeaver', 'Trello', 'n8n', 'SSH / cPanel', 'Scrum', 'Kanban'],
    },
    {
      label: 'AI & Automation',
      items: ['Claude (Anthropic)', 'ChatGPT (OpenAI)', 'Google Gemini', 'GitHub Copilot', 'AI agents', 'Spec-Driven Development'],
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
    'Full stack: React and Angular on the frontend; Laravel, Node.js and .NET on the backend',
    'Microfrontends with Single-SPA, React and Angular',
    'Technical SEO, GEO and web analytics (GTM, GA4, Clarity, Google Ads)',
    'Data analysis with Power BI and MicroStrategy',
    'Applied AI: Claude agents and Spec-Driven Development',
  ],
  faq: [
    {
      question: 'Who is Jennifer Arabel?',
      answer:
        'Full Stack Developer with experience in React, Angular and TypeScript on the frontend, Laravel and Node.js on the backend, and .NET for desktop applications, focused on building scalable, maintainable websites and applications aligned with best practices. She integrates AI tools (Spec-Driven Development) into her daily workflow to optimize development, automate tasks and improve productivity.',
    },
    {
      question: 'What technologies does Jennifer Arabel master?',
      answer:
        'JavaScript, TypeScript, HTML5, CSS3, React, Angular, Tailwind CSS, Bootstrap, PrimeNG, Angular Material, DaisyUI, Node.js, Laravel, Java, Spring Boot, MySQL, JPA, Hibernate, Microfrontends, Single-SPA, REST APIs, Google Tag Manager, GA4, Microsoft Clarity, Google Ads, Power BI, MicroStrategy, Excel, Drupal, DNN, Salesforce, .NET 10, WPF, Git, GitFlow, Bitbucket, Postman, DBeaver, Trello, n8n, Scrum, Kanban.',
    },
    {
      question: 'Where does Jennifer Arabel currently work?',
      answer:
        'Full Stack Developer at PM7 Group (August 2026 – Present). She builds the corporate website with React 19, TypeScript, Tailwind CSS v4 and Laravel, Windows weighing software with WPF and .NET 10, and contributes to a B2B prospecting system with Claude agents and Apollo data.',
    },
    {
      question: 'What work experience does Jennifer Arabel have?',
      answer:
        'Full Stack Developer at PM7 Group (since August 2026): corporate website, weighing software (WPF, .NET 10) and B2B prospecting with Claude agents. Freelance Full Stack Developer for Moritt Hermanos (October 2026): corporate website with React 19 and a Laravel API. Frontend Developer at Moby Digital (June 2025 – August 2026): microfrontends with React, Angular and Single-SPA, the company website, the Payway website for a banking client (Drupal, Salesforce, GTM, GA4) and an n8n chatbot. Data Analyst at Andesmar (May 2025 – May 2026): route and pricing analysis with Excel, Power BI, MicroStrategy and Betterez, plus frontend work on turismoandesmar.com with DNN.',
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
        'Yes, Jennifer Arabel is open to new opportunities as a Full Stack or Frontend Developer, as well as web analytics, data or digital marketing roles, both remote and hybrid positions in Chile or internationally. Contact her at jennifer.arabel@gmail.com or via LinkedIn.',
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

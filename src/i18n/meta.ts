export type LocaleMeta = {
  title: string
  description: string
  ogLocale: string
}

const TITLE = 'Jennifer Arabel | Full Stack Developer — React, Angular & Node.js'

export const meta: Record<'es' | 'en', LocaleMeta> = {
  es: {
    title: TITLE,
    description:
      'Jennifer Arabel — Full Stack Developer con experiencia en React, Angular, Node.js y TypeScript. Microfrontends, APIs REST, SEO técnico y analítica web. Curicó, Chile.',
    ogLocale: 'es_CL',
  },
  en: {
    title: TITLE,
    description:
      'Jennifer Arabel — Full Stack Developer with experience in React, Angular, Node.js and TypeScript. Microfrontends, REST APIs, technical SEO and web analytics. Available for remote work.',
    ogLocale: 'en_US',
  },
}

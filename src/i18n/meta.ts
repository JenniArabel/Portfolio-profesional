export type LocaleMeta = {
  title: string
  description: string
  ogLocale: string
}

const TITLE = 'Jennifer Arabel | Full Stack Developer — React, Angular & TypeScript'

export const meta: Record<'es' | 'en', LocaleMeta> = {
  es: {
    title: TITLE,
    description:
      'Jennifer Arabel — Full Stack Developer en Curicó, Chile: React, Angular, TypeScript, Laravel y .NET. SEO técnico, analítica web y análisis de datos.',
    ogLocale: 'es_CL',
  },
  en: {
    title: TITLE,
    description:
      'Jennifer Arabel — Full Stack Developer based in Curicó, Chile: React, Angular, TypeScript, Laravel and .NET. Technical SEO, web analytics and data analysis. Open to remote work.',
    ogLocale: 'en_US',
  },
}

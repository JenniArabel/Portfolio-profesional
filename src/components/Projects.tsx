import { delay } from '../lib/reveal'
import { useLanguage } from '../i18n/LanguageContext'
import { trackEvent } from '../hooks/useTrack'

const STATUS_STYLES = {
  production: { badge: 'bg-ok/10 text-ok ring-ok/30', dot: 'bg-ok' },
  soon: { badge: 'bg-warn/10 text-warn ring-warn/30', dot: 'bg-warn' },
} as const

export function Projects() {
  const { t, data } = useLanguage()

  return (
    <section id="proyectos" className="scroll-mt-24 border-b border-border/80 bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 data-reveal className="font-display text-2xl font-semibold tracking-tight text-text-heading sm:text-3xl">
          {t('projects.title')}
        </h2>
        <p data-reveal style={delay(1)} className="mt-3 max-w-2xl text-text-muted">{t('projects.description')}</p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.projects.map((project, index) => {
            const status = STATUS_STYLES[project.status]
            const onVisit = () => trackEvent('click_project', { project: project.name })

            return (
              <article
                key={project.name}
                data-reveal
                style={delay(index)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-card/40 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-500/30 hover:shadow-lg hover:shadow-fuchsia-950/20"
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={onVisit}
                  tabIndex={-1}
                  aria-hidden
                  className="block aspect-[8/5] overflow-hidden border-b border-border bg-surface-hover"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={960}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </a>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">{project.kind}</p>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${status.badge}`}
                    >
                      <span className={`size-1.5 rounded-full ${status.dot}`} aria-hidden />
                      {t(`projects.${project.status}`)}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-text-heading">{project.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{project.description}</p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-text-muted">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-fuchsia-500/70" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <span className="inline-flex rounded-md border border-border/80 bg-surface/80 px-2 py-1 text-xs font-medium text-text-body">
                          {tech}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={onVisit}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition hover:text-accent-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
                  >
                    {t('projects.visit')}
                    <span className="sr-only"> — {project.name}</span>
                    <svg className="size-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7m0 0H8m9 0v9" />
                    </svg>
                  </a>
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer noopener"
                      onClick={() => trackEvent('click_project_code', { project: project.name })}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted transition hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
                    >
                      <svg className="size-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                      </svg>
                      {t('projects.code')}
                      <span className="sr-only"> — {project.name}</span>
                    </a>
                  )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

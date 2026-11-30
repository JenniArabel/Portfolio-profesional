import { delay } from '../lib/reveal'
import { useLanguage } from '../i18n/LanguageContext'

export function Skills() {
  const { t, data } = useLanguage()

  return (
    <section id="habilidades" className="scroll-mt-24 border-b border-border/80 bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 data-reveal className="font-display text-2xl font-semibold tracking-tight text-text-heading sm:text-3xl">
          {t('skills.title')}
        </h2>
        <p data-reveal style={delay(1)} className="mt-3 max-w-2xl text-text-muted">
          {t('skills.description')}
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {data.skillGroups.map((group, index) => (
            <div
              key={group.label}
              data-reveal
              style={delay(index % 3)}
              className="rounded-2xl border border-border bg-surface-card/30 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-fuchsia-500/30"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                {group.label}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <span className="inline-flex rounded-lg border border-border/80 bg-surface/80 px-3 py-1.5 text-xs font-medium text-text-body transition hover:border-fuchsia-500/50 hover:text-accent-strong">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12" data-reveal>
          <div className="rounded-2xl border border-border bg-surface-card/30 p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-text-heading">{t('skills.softSkills')}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {data.softSkills.map((s) => (
                <li key={s}>
                  <span className="inline-flex rounded-full bg-fuchsia-500/10 px-4 py-2 text-xs font-medium text-accent-strong ring-1 ring-inset ring-fuchsia-500/25">
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

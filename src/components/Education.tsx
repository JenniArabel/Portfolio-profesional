import { delay } from '../lib/reveal'
import { useLanguage } from '../i18n/LanguageContext'

export function Education() {
  const { t, data } = useLanguage()

  return (
    <section id="formacion" className="scroll-mt-24 border-b border-border/80 bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 data-reveal className="font-display text-2xl font-semibold tracking-tight text-text-heading sm:text-3xl">
          {t('education.title')}
        </h2>
        <p data-reveal style={delay(1)} className="mt-3 max-w-2xl text-text-muted">
          {t('education.description')}
        </p>

        <div className="mt-10 max-w-2xl space-y-6">
          {data.education.map((item, index) => (
            <div
              key={`${item.degree}-${item.period}`}
              data-reveal
              style={delay(index)}
              className="rounded-2xl border border-border bg-surface-card/40 p-6 sm:p-8"
            >
              <h3 className="text-xl font-semibold text-text-heading">{item.degree}</h3>
              <p className="mt-2 text-accent">{item.institution}</p>
              <p className="mt-4 text-sm text-text-subtle">{item.period}</p>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-12 rounded-2xl p-4 sm:p-8">
          <h3 className="font-display text-lg font-semibold text-text-heading">{t('education.certifications')}</h3>
          <ul className="mt-4 space-y-3 text-sm text-text-muted">
            {data.certifications.map((c) => (
              <li key={c} className="flex gap-3 border-l-2 border-fuchsia-500/40 pl-3">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

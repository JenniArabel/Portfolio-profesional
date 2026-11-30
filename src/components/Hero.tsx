import { delay } from '../lib/reveal'
import { profile } from '../data/cv'
import { useLanguage } from '../i18n/LanguageContext'
import { DownloadCvButton } from './DownloadCvButton'
import { trackEvent } from '../hooks/useTrack'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-border/80 bg-linear-to-b from-surface via-surface to-fuchsia-950/20"
    >
      <div
        className="glow-drift pointer-events-none absolute -left-32 top-20 size-96 rounded-full bg-fuchsia-600/20 blur-3xl"
        aria-hidden
      />
      <div
        className="glow-drift glow-drift-reverse pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-purple-600/15 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <p className="hero-enter text-sm font-medium uppercase tracking-[0.2em] text-accent">
          {t('hero.portfolio')}
        </p>
        <h1 style={delay(1, 120)} className="hero-enter mt-4 font-display text-4xl font-semibold tracking-tight text-text-heading sm:text-5xl lg:text-6xl">
          {profile.name.split(' ')[0]}{' '}
          <span className="bg-linear-to-r from-grad-from via-grad-via to-grad-to bg-clip-text text-transparent">
            {profile.name.split(' ').slice(1).join(' ')}
          </span>
        </h1>
        <p style={delay(2, 120)} className="hero-enter mt-4 max-w-2xl text-lg text-text-muted sm:text-xl">
          {profile.title}
          <span className="text-text-subtle"> · </span>
          <span className="text-text-body">{profile.headline}</span>
        </p>
        <div style={delay(3, 120)} className="hero-enter mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="text-sm text-text-subtle">{profile.location}</p>
          <a
            href="#contacto"
            onClick={() => trackEvent('click_cta', { cta: 'disponible' })}
            className="inline-flex items-center gap-2 rounded-full bg-ok/10 px-3 py-1 text-xs font-medium text-ok ring-1 ring-inset ring-ok/30 transition hover:bg-ok/15"
          >
            <span className="relative flex size-2" aria-hidden>
              <span className="pulse-ring absolute inline-flex size-full rounded-full bg-ok" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            {t('hero.available')}
          </a>
        </div>

        <div style={delay(4, 120)} className="hero-enter mt-10 flex flex-wrap gap-3">
          <a
            href="#contacto"
            onClick={() => trackEvent('click_cta', { cta: 'contactar' })}
            className="inline-flex items-center justify-center rounded-xl bg-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition hover:-translate-y-0.5 hover:bg-fuchsia-500 hover:shadow-fuchsia-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            {t('hero.contact')}
          </a>
          <a
            href="#experiencia"
            onClick={() => trackEvent('click_cta', { cta: 'ver_experiencia' })}
            className="inline-flex items-center justify-center rounded-xl border border-border bg-surface-card/50 px-5 py-3 text-sm font-semibold text-text-heading transition hover:border-fuchsia-500/50 hover:text-accent-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
          >
            {t('hero.viewExperience')}
          </a>
          <DownloadCvButton />
        </div>
      </div>
    </section>
  )
}

import { whatsappUrl } from '../lib/whatsapp'
import { WhatsAppIcon } from './WhatsAppButton'
import { delay } from '../lib/reveal'
import { profile } from '../data/cv'
import { trackEvent } from '../hooks/useTrack'
import { useLanguage } from '../i18n/LanguageContext'

export function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contacto" className="scroll-mt-24 bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 data-reveal className="font-display text-2xl font-semibold tracking-tight text-text-heading sm:text-3xl">
          {t('contact.title')}
        </h2>
        <p data-reveal style={delay(1)} className="mt-3 max-w-2xl text-text-muted">
          {t('contact.description')}
        </p>

        <div
          data-reveal
          style={delay(2)}
          className="mt-10 flex flex-col gap-5 rounded-2xl border border-ok/30 bg-ok/5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <p className="flex items-center gap-2 font-display text-lg font-semibold text-text-heading">
              <span className="relative flex size-2.5" aria-hidden>
                <span className="pulse-ring absolute inline-flex size-full rounded-full bg-ok" />
                <span className="relative inline-flex size-2.5 rounded-full bg-ok" />
              </span>
              {t('contact.availabilityTitle')}
            </p>
            <p className="mt-2 max-w-xl text-sm text-text-muted">{t('contact.availability')}</p>
          </div>
          <a
            href={whatsappUrl(t('contact.whatsappMessage'))}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => trackEvent('click_social', { network: 'whatsapp' })}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1da851] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-green-900/20 transition hover:-translate-y-0.5 hover:bg-[#178f44] focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <WhatsAppIcon className="size-5" />
            {t('contact.whatsappCta')}
          </a>
        </div>

        <div data-reveal style={delay(3)} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href={`mailto:${profile.email}`}
            onClick={() => trackEvent('click_social', { network: 'email' })}
            className="group rounded-2xl border border-border bg-surface-card/40 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-fuchsia-500/40 hover:shadow-lg hover:shadow-fuchsia-950/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              {t('contact.email')}
            </span>
            <p className="mt-2 break-all text-sm font-medium text-text-heading group-hover:text-accent-strong">
              {profile.email}
            </p>
          </a>

          <a
            href={`tel:${profile.phone.replace(/\s/g, '')}`}
            onClick={() => trackEvent('click_social', { network: 'phone' })}
            className="group rounded-2xl border border-border bg-surface-card/40 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-fuchsia-500/40 hover:shadow-lg hover:shadow-fuchsia-950/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              {t('contact.phone')}
            </span>
            <p className="mt-2 text-sm font-medium text-text-heading group-hover:text-accent-strong">
              {profile.phone}
            </p>
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => trackEvent('click_social', { network: 'linkedin' })}
            className="group rounded-2xl border border-border bg-surface-card/40 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-fuchsia-500/40 hover:shadow-lg hover:shadow-fuchsia-950/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              {t('contact.linkedin')}
            </span>
            <p className="mt-2 text-sm font-medium text-text-heading group-hover:text-accent-strong">
              linkedin.com/in/jenniferarabel
            </p>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => trackEvent('click_social', { network: 'github' })}
            className="group rounded-2xl border border-border bg-surface-card/40 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-fuchsia-500/40 hover:shadow-lg hover:shadow-fuchsia-950/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              {t('contact.github')}
            </span>
            <p className="mt-2 text-sm font-medium text-text-heading group-hover:text-accent-strong">
              github.com/JenniArabel
            </p>
          </a>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { getStoredConsent, saveConsent, type ConsentChoice } from '../lib/consent'

export function ConsentBanner() {
  const { t } = useLanguage()
  const [decided, setDecided] = useState(() => typeof window === 'undefined' || getStoredConsent() !== null)

  if (decided) return null

  const choose = (choice: ConsentChoice) => {
    saveConsent(choice)
    setDecided(true)
  }

  return (
    <section
      aria-label={t('consent.label')}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl border border-border bg-surface-card p-4 shadow-2xl shadow-black/30 sm:inset-x-6 sm:bottom-6 sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-text-body">{t('consent.message')}</p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose('denied')}
            className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-text-heading transition hover:bg-surface-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
          >
            {t('consent.reject')}
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="rounded-xl bg-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-fuchsia-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            {t('consent.accept')}
          </button>
        </div>
      </div>
    </section>
  )
}

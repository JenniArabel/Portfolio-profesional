import { useCallback, useRef } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { trackEvent } from '../hooks/useTrack'

export function DownloadCvButton() {
  const generating = useRef(false)
  const { t, data } = useLanguage()

  const handleDownload = useCallback(async () => {
    if (generating.current) return
    generating.current = true
    trackEvent('download_cv')

    try {
      const { buildCvPdf } = await import('../lib/cvPdf')
      const doc = await buildCvPdf(data, {
        summary: t('downloadCv.summary'),
        experience: t('experience.title'),
        projects: t('projects.title'),
        technicalSkills: t('downloadCv.technicalSkills'),
        softSkills: t('downloadCv.softSkills'),
        education: t('downloadCv.education'),
        certifications: t('downloadCv.certifications'),
        production: t('projects.production'),
        soon: t('projects.soon'),
      })
      doc.save('CV-Jennifer-Arabel.pdf')
    } finally {
      generating.current = false
    }
  }, [t, data])

  return (
    <button
      onClick={handleDownload}
      className="inline-flex items-center justify-center rounded-xl border border-border bg-surface-card/50 px-5 py-3 text-sm font-semibold text-text-heading transition hover:border-fuchsia-500/50 hover:text-fuchsia-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
    >
      <svg
        className="mr-2 size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 10v6m0 0-3-3m3 3 3-3m2 8H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z"
        />
      </svg>
      {t('downloadCv.button')}
    </button>
  )
}

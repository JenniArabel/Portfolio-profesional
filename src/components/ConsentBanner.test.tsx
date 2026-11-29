import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LanguageProvider } from '../i18n/LanguageContext'
import { ConsentBanner } from './ConsentBanner'

function renderBanner() {
  return render(
    <LanguageProvider initialLocale="es">
      <ConsentBanner />
    </LanguageProvider>,
  )
}

describe('ConsentBanner', () => {
  const gtag = vi.fn()

  beforeEach(() => {
    localStorage.clear()
    gtag.mockClear()
    window.gtag = gtag
  })

  afterEach(() => {
    cleanup()
    delete window.gtag
  })

  it('is shown when the visitor has not decided yet', () => {
    renderBanner()
    expect(screen.getByRole('region', { name: /cookies/i })).toBeInTheDocument()
  })

  it('grants consent, stores the choice and hides itself on accept', async () => {
    renderBanner()
    await userEvent.click(screen.getByRole('button', { name: 'Aceptar' }))

    expect(gtag).toHaveBeenCalledWith('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted',
    })
    expect(localStorage.getItem('consent')).toBe('granted')
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
  })

  it('keeps consent denied on reject', async () => {
    renderBanner()
    await userEvent.click(screen.getByRole('button', { name: 'Rechazar' }))

    expect(gtag).toHaveBeenCalledWith('consent', 'update', expect.objectContaining({ analytics_storage: 'denied' }))
    expect(localStorage.getItem('consent')).toBe('denied')
  })

  it('stays hidden when a choice was already stored', () => {
    localStorage.setItem('consent', 'granted')
    renderBanner()
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
  })
})

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LanguageProvider } from '../i18n/LanguageContext'
import { Contact } from './Contact'

beforeEach(() => {
  localStorage.clear()
  window.dataLayer = []
})

afterEach(() => {
  cleanup()
  window.history.replaceState(null, '', '/')
})

describe('Contact', () => {
  it('links WhatsApp with a prefilled message in the current language', () => {
    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>,
    )
    const link = screen.getByRole('link', { name: /WhatsApp/ })
    const href = link.getAttribute('href') ?? ''
    expect(href.startsWith('https://wa.me/56930254223?text=')).toBe(true)
    expect(decodeURIComponent(href.split('text=')[1])).toContain('vi tu portafolio')
    expect(screen.getByText(/Región del Maule/)).toBeInTheDocument()
  })

  it('tracks WhatsApp clicks', () => {
    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>,
    )
    fireEvent.click(screen.getByRole('link', { name: /WhatsApp/ }))
    expect(window.dataLayer).toContainEqual(expect.objectContaining({ network: 'whatsapp' }))
  })
})

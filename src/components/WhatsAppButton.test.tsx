import { act, cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LanguageProvider } from '../i18n/LanguageContext'
import { WhatsAppButton } from './WhatsAppButton'

function setScroll(y: number) {
  Object.defineProperty(window, 'scrollY', { value: y, configurable: true })
}

beforeEach(() => {
  localStorage.clear()
  setScroll(0)
})

afterEach(() => {
  cleanup()
  setScroll(0)
})

describe('WhatsAppButton', () => {
  it('stays hidden at the top and appears after scrolling past the hero', async () => {
    const { container } = render(
      <LanguageProvider>
        <WhatsAppButton />
      </LanguageProvider>,
    )
    const link = container.querySelector('a')!
    expect(link).toHaveAttribute('aria-hidden', 'true')
    expect(link).toHaveAttribute('tabindex', '-1')
    expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/56930254223\?text=/)

    setScroll(900)
    await act(async () => {
      window.dispatchEvent(new Event('scroll'))
      await new Promise((r) => requestAnimationFrame(() => r(null)))
    })
    expect(link).toHaveAttribute('aria-hidden', 'false')
    expect(link).toHaveAttribute('tabindex', '0')
  })
})

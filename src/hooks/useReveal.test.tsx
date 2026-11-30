import { render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useReveal } from './useReveal'

class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = []
  callback: IntersectionObserverCallback
  observed: Element[] = []

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    MockIntersectionObserver.instances.push(this)
  }
  observe(el: Element) {
    this.observed.push(el)
  }
  unobserve(el: Element) {
    this.observed = this.observed.filter((e) => e !== el)
  }
  disconnect() {
    this.observed = []
  }
  trigger(el: Element) {
    this.callback(
      [{ target: el, isIntersecting: true }] as unknown as IntersectionObserverEntry[],
      this as unknown as IntersectionObserver,
    )
  }
}

function Page() {
  useReveal()
  return (
    <>
      <p data-reveal data-testid="above">Arriba</p>
      <p data-reveal data-testid="below">Abajo</p>
    </>
  )
}

beforeEach(() => {
  MockIntersectionObserver.instances = []
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    return { top: this.dataset.testid === 'below' ? 5000 : 10 } as DOMRect
  })
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('useReveal', () => {
  it('hides only below-the-fold elements and reveals them when they intersect', () => {
    const { getByTestId } = render(<Page />)
    const above = getByTestId('above')
    const below = getByTestId('below')

    expect(above).not.toHaveClass('reveal-pending')
    expect(below).toHaveClass('reveal-pending')

    MockIntersectionObserver.instances[0].trigger(below)
    expect(below).toHaveClass('is-visible')
    expect(MockIntersectionObserver.instances[0].observed).not.toContain(below)
  })

  it('does nothing when the user prefers reduced motion', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('reduce') }))
    const { getByTestId } = render(<Page />)
    expect(getByTestId('below')).not.toHaveClass('reveal-pending')
    expect(MockIntersectionObserver.instances).toHaveLength(0)
  })

  it('leaves content visible after unmount cleanup', () => {
    const { getByTestId, unmount } = render(<Page />)
    const below = getByTestId('below')
    unmount()
    expect(below).not.toHaveClass('reveal-pending')
  })
})

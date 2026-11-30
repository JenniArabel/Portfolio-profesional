import { useEffect } from 'react'

/**
 * Fades in elements marked with `data-reveal` as they scroll into view.
 *
 * Content is visible by default (prerendered HTML, no JS, reduced motion).
 * Only elements still below the fold when the page hydrates are hidden, so
 * nothing on screen flickers. Each element is revealed once, then the
 * attribute is removed so its own hover transitions work normally.
 */
export function useReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const marked: HTMLElement[] = []
    const pending = new Set<HTMLElement>()
    const finish = (el: HTMLElement) => {
      el.classList.remove('reveal-pending', 'is-visible')
      el.removeAttribute('data-reveal')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          observer.unobserve(el)
          pending.delete(el)
          el.addEventListener('transitionend', () => finish(el), { once: true })
          el.classList.add('is-visible')
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    )

    // A jump (anchor link, fast scroll) can skip past elements without them
    // ever intersecting: show those at once so nothing above stays hidden.
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        pending.forEach((el) => {
          if (el.getBoundingClientRect().bottom < 0) {
            observer.unobserve(el)
            pending.delete(el)
            finish(el)
          }
        })
      })
    }

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return
      el.classList.add('reveal-pending')
      marked.push(el)
      pending.add(el)
      observer.observe(el)
    })
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
      marked.forEach((el) => el.classList.remove('reveal-pending', 'is-visible'))
    }
  }, [])
}

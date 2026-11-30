import type { CSSProperties } from 'react'

/** Stagger helper for `data-reveal` and `.hero-enter` animations. */
export function delay(step: number, ms = 90): CSSProperties {
  return { '--reveal-delay': `${step * ms}ms` } as CSSProperties
}

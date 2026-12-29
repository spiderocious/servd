import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
})

beforeEach(() => {
  // jsdom lacks matchMedia (ThemeProvider + Responsive read it). Default to light / desktop.
  if (!window.matchMedia) {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
      }),
    })
  }
  // The money-ops hooks mint an Idempotency-Key via crypto.randomUUID; polyfill if jsdom lacks it.
  if (!globalThis.crypto) {
    Object.defineProperty(globalThis, 'crypto', { value: {}, writable: true })
  }
  if (!globalThis.crypto.randomUUID) {
    Object.defineProperty(globalThis.crypto, 'randomUUID', {
      writable: true,
      value: () => '00000000-0000-4000-8000-000000000000' as `${string}-${string}-${string}-${string}-${string}`,
    })
  }
})

// jsdom doesn't implement ResizeObserver; @servd/ui's Chart and Input measure with it. A no-op is enough.
if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  }
}

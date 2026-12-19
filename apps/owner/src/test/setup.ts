import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Unmount React trees between tests so the DOM and query caches don't leak across cases.
afterEach(() => {
  cleanup()
})

// jsdom doesn't implement matchMedia; the ThemeProvider and the Responsive helper read it.
// Default to light / desktop; individual tests can override window.matchMedia if they need to.
beforeEach(() => {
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
})

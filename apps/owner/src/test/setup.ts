import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach, vi } from 'vitest'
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

// jsdom doesn't implement ResizeObserver; @servd/ui's Chart and Input measure with it. A no-op is enough —
// layout isn't computed in jsdom anyway, so there is never a size change to report.
if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  }
}

// Screens gate controls with `Allow` / `useCan` from @servd/cosmos, which hide everything when no permissions
// are provided. The screen tests render a single screen with no access provider, so give them an "allowed"
// person: these tests check what the controls DO, not who may see them (that is covered by the QA
// permission suites and the @servd/cosmos package tests).
vi.mock('@servd/cosmos', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@servd/cosmos')>()
  return {
    ...actual,
    Allow: ({ children }: { children?: import('react').ReactNode }) => children ?? null,
    useCan: () => true,
    useCanAny: () => true,
    useHeld: () => new actual.PermSet(Object.keys(actual.CATALOGUE)),
    useAccess: (k: keyof typeof actual.CATALOGUE) => actual.decide(new actual.PermSet(Object.keys(actual.CATALOGUE)), k, undefined),
  }
})

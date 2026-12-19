import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

/**
 * App-local theme provider. Owns the `data-theme` attribute on `<html>` (tokens.css keys dark mode
 * off `[data-theme="dark"]`) and persists the choice. This is app infrastructure — a context with
 * document/localStorage side effects — not a @servd/ui visual primitive, so it lives in the app's
 * `app/` layer rather than the library.
 *
 * NOTE (flag): theme toggling recurs across all five apps (owner/kitchen/waiter/guest/admin). This is
 * a candidate to promote to a single shared provider later; kept app-local for now to avoid blocking
 * the owner port on a cross-app library change. Not a Tailwind escape — no raw utilities here.
 */

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'servd.theme'

interface ThemeContextValue {
  theme: Theme
  toggleTheme(): void
  setTheme(theme: Theme): void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function readInitialTheme(): Theme {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const setTheme = useCallback((next: Theme) => setThemeState(next), [])
  const toggleTheme = useCallback(() => setThemeState((t) => (t === 'light' ? 'dark' : 'light')), [])

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, toggleTheme, setTheme }),
    [theme, toggleTheme, setTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/** Throws outside its provider (persona invariant: context hooks must not silently no-op). */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within <ThemeProvider>')
  return ctx
}

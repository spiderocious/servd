import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

/**
 * App-local theme provider for the guest storefront. Owns the `data-theme` attribute on `<html>`
 * (tokens.css keys dark mode off `[data-theme="dark"]`) and persists the guest's choice.
 *
 * The guest Appearance control (Figma 2036:1374) offers **three** choices — Light / Dark / System —
 * not a binary toggle. So the provider tracks a `preference` (`'light'|'dark'|'system'`) and resolves
 * it to the effective `theme`: an explicit choice wins; `system` follows `prefers-color-scheme` live.
 * `theme` stays the resolved `'light'|'dark'` so existing consumers (icons, etc.) are unchanged.
 */

export type ThemePreference = 'light' | 'dark' | 'system'
type Theme = 'light' | 'dark'

const STORAGE_KEY = 'servd.theme'

interface ThemeContextValue {
  /** The resolved, effective theme currently applied. */
  theme: Theme
  /** The guest's stored preference (what the Appearance control shows selected). */
  preference: ThemePreference
  /** Set the preference (Light / Dark / System). */
  setPreference(pref: ThemePreference): void
  /** Flip the effective theme light↔dark (sets an explicit preference). Kept for the old toggle sites. */
  toggleTheme(): void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function readInitialPreference(): ThemePreference {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  // No stored choice: Light — every Figma storefront frame (and the appearance sheet's selected row) is
  // light, and the old storefront defaulted to light too. A guest can still pick Dark/System; the choice
  // is remembered on this device.
  return 'light'
}

function resolve(pref: ThemePreference): Theme {
  return pref === 'system' ? systemTheme() : pref
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>(readInitialPreference)
  const [theme, setTheme] = useState<Theme>(() => resolve(readInitialPreference()))

  // Apply + persist. When the preference is `system`, track OS changes live.
  useEffect(() => {
    const apply = () => setTheme(resolve(preference))
    apply()
    localStorage.setItem(STORAGE_KEY, preference)
    if (preference !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [preference])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const setPreference = useCallback((pref: ThemePreference) => setPreferenceState(pref), [])
  // Flip the currently-applied theme to its opposite, as an explicit preference.
  const toggleTheme = useCallback(() => setPreferenceState(theme === 'light' ? 'dark' : 'light'), [theme])

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, preference, setPreference, toggleTheme }),
    [theme, preference, setPreference, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/** Throws outside its provider (persona invariant: context hooks must not silently no-op). */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within <ThemeProvider>')
  return ctx
}

import { useCallback, useState } from 'react'

/** Where the guest's name lives: ONE key for the device (a guest's name is theirs, not per table), so they
 * are only asked once even if they scan several tables. */
export const GUEST_NAME_KEY = 'servd.guest.name'

export const MAX_GUEST_NAME = 40

function read(): string {
  try {
    return (window.localStorage.getItem(GUEST_NAME_KEY) ?? '').trim()
  } catch {
    return '' // storage blocked (private mode…): behave as "no name yet"
  }
}

/** Clean what the guest typed: trim, collapse inner whitespace, cap the length. */
export function cleanGuestName(input: string): string {
  return input.replace(/\s+/g, ' ').trim().slice(0, MAX_GUEST_NAME)
}

/**
 * The guest's name, persisted to localStorage. `name` is '' until one is saved. `save` returns false (and
 * stores nothing) for a blank name, so the caller can show its inline error.
 */
export function useGuestName(): { name: string; save: (raw: string) => boolean } {
  const [name, setName] = useState<string>(read)
  const save = useCallback((raw: string) => {
    const clean = cleanGuestName(raw)
    if (!clean) return false
    try {
      window.localStorage.setItem(GUEST_NAME_KEY, clean)
    } catch {
      // storage blocked: keep it for this session only (state below) — the guest still gets through the gate
    }
    setName(clean)
    return true
  }, [])
  return { name, save }
}

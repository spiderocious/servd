import { useCallback, useEffect, useState } from 'react'

const KEY = 'servd.owner.sound'

function initial(): boolean {
  if (typeof window === 'undefined') return true
  const stored = window.localStorage.getItem(KEY)
  return stored === null ? true : stored === 'on'
}

/**
 * Notification-sound preference for the owner console (the top-bar speaker toggle). Persisted to
 * localStorage so it survives reloads. Defaults on. The actual chime playback is wired where new
 * orders arrive; this hook only owns the on/off preference.
 */
export function useSound() {
  const [enabled, setEnabled] = useState<boolean>(initial)

  useEffect(() => {
    window.localStorage.setItem(KEY, enabled ? 'on' : 'off')
  }, [enabled])

  const toggle = useCallback(() => setEnabled((v) => !v), [])

  return { enabled, toggle }
}

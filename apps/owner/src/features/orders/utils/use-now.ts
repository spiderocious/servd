import { useEffect, useState } from 'react'

/**
 * A ticking clock: `Date.now()` re-read every `intervalMs` while `enabled`, so a card can render a
 * per-second countdown without making the whole Orders screen re-render every second. When disabled it
 * does not tick (and costs nothing), but still returns a current value.
 */
export function useNow(enabled: boolean, intervalMs = 1000): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!enabled) return
    setNow(Date.now())
    const id = window.setInterval(() => setNow(Date.now()), intervalMs)
    return () => window.clearInterval(id)
  }, [enabled, intervalMs])
  return now
}

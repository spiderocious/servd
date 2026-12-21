import { useCallback, useEffect, useState } from 'react'

/** A whole-second countdown. `restart()` resets it (e.g. after a code is re-sent); it stops at 0. */
export function useCountdown(initialSeconds: number): { secondsLeft: number; restart: () => void } {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds)
  useEffect(() => {
    if (secondsLeft <= 0) return
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [secondsLeft])
  const restart = useCallback(() => setSecondsLeft(initialSeconds), [initialSeconds])
  return { secondsLeft, restart }
}

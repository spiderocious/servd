import { useEffect, useState } from 'react'

/** `value`, but only after it has stopped changing for `delayMs`. Holds the live link-availability check
 * until the owner has finished typing. */
export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(id)
  }, [value, delayMs])
  return debounced
}

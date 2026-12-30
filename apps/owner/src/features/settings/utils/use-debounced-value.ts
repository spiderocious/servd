import { useEffect, useState } from 'react'

/** `value`, but only after it has stopped changing for `delayMs`. Used to hold a live name-enquiry until
 * the owner has finished typing the account number. */
export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(id)
  }, [value, delayMs])
  return debounced
}

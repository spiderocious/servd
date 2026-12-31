import { useCallback, useState } from 'react'
import { GUEST_NAME_KEY, cleanGuestName } from './use-guest-name'

/** Where the guest's phone lives: ONE key per device (a guest's phone is theirs, not per table), so they are
 * only asked once even if they scan several tables. */
export const GUEST_PHONE_KEY = 'servd.guest.phone'
/** The guest's email (optional) — used to send them a receipt (email 17). One key per device. */
export const GUEST_EMAIL_KEY = 'servd.guest.email'
/** Set once the guest has answered the details step (shared something or skipped), so we don't re-ask. */
export const GUEST_DETAILS_SEEN_KEY = 'servd.guest.details-seen'

export const MAX_GUEST_PHONE = 20

function readKey(key: string): string {
  try {
    return (window.localStorage.getItem(key) ?? '').trim()
  } catch {
    return ''
  }
}

/** Normalise a typed phone the same way the backend does: keep digits + a single leading '+', drop
 * separators. Returns '' for anything with no usable digits. */
export function cleanGuestPhone(input: string): string {
  const trimmed = input.trim()
  if (!trimmed) return ''
  let out = ''
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i]!
    if (ch >= '0' && ch <= '9') out += ch
    else if (ch === '+' && i === 0) out += ch
    // separators (space, dash, dot, brackets) are dropped; other chars too (validated separately)
  }
  return out.slice(0, MAX_GUEST_PHONE)
}

/** True when the phone has enough digits to be plausible (matches the backend's ≥4 digit rule). */
export function isValidGuestPhone(cleaned: string): boolean {
  if (!cleaned) return true // empty is allowed (optional field)
  const digits = cleaned.replace(/^\+/, '')
  return /^\d+$/.test(digits) && digits.length >= 4
}

/** True when the email looks valid (or is empty — optional). Matches the backend's lenient check. */
export function isValidGuestEmail(input: string): boolean {
  const email = input.trim()
  if (!email) return true // empty is allowed (optional field)
  if (email.length > 254) return false
  const at = email.indexOf('@')
  return at > 0 && at < email.length - 1 && email.slice(at).includes('.')
}

export interface GuestDetails {
  name: string
  phone: string
  email: string
  /** Whether the guest has already answered the details step on this device. */
  seen: boolean
  /** Persist whatever was given (all optional) and mark the step seen. */
  save: (rawName: string, rawPhone: string, rawEmail?: string) => void
  /** Continue without sharing; still mark the step seen so we don't re-ask. */
  skip: () => void
}

/**
 * The guest's shared details (name + phone), persisted to localStorage. Both are optional. `save` stores
 * whatever is non-empty and marks the step seen; `skip` marks it seen without storing. The owner's Customers
 * screen renders whatever was shared (blanks show as "—").
 */
export function useGuestDetails(): GuestDetails {
  const [name, setName] = useState<string>(() => readKey(GUEST_NAME_KEY))
  const [phone, setPhone] = useState<string>(() => readKey(GUEST_PHONE_KEY))
  const [email, setEmail] = useState<string>(() => readKey(GUEST_EMAIL_KEY))
  const [seen, setSeen] = useState<boolean>(() => readKey(GUEST_DETAILS_SEEN_KEY) === '1')

  const markSeen = useCallback(() => {
    try {
      window.localStorage.setItem(GUEST_DETAILS_SEEN_KEY, '1')
    } catch {
      // storage blocked: keep it for this session via state
    }
    setSeen(true)
  }, [])

  const save = useCallback(
    (rawName: string, rawPhone: string, rawEmail?: string) => {
      const cleanName = cleanGuestName(rawName)
      const cleanPhone = cleanGuestPhone(rawPhone)
      const cleanEmail = (rawEmail ?? '').trim()
      try {
        if (cleanName) window.localStorage.setItem(GUEST_NAME_KEY, cleanName)
        if (cleanPhone) window.localStorage.setItem(GUEST_PHONE_KEY, cleanPhone)
        if (cleanEmail) window.localStorage.setItem(GUEST_EMAIL_KEY, cleanEmail)
      } catch {
        // storage blocked: session-only via state below
      }
      setName(cleanName)
      setPhone(cleanPhone)
      setEmail(cleanEmail)
      markSeen()
    },
    [markSeen],
  )

  const skip = useCallback(() => {
    markSeen()
  }, [markSeen])

  return { name, phone, email, seen, save, skip }
}

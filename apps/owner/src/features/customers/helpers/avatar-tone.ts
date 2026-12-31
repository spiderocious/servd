import type { AvatarTone } from '@servd/ui'

/**
 * Deterministic avatar tint for a customer, matching the Figma Customers list
 * (6242:40391) where initials sit on a rotating coloured tint — never a flat grey.
 *
 * The tone is stable per customer (hashed from a stable key such as the phone) so
 * a given guest always keeps the same colour across renders and pages.
 */
const TONES: readonly AvatarTone[] = ['brand', 'green', 'pink']

export function avatarToneFor(key: string): AvatarTone {
  let hash = 0
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) | 0
  }
  return TONES[Math.abs(hash) % TONES.length] ?? 'brand'
}

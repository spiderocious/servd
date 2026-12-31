import { CATALOGUE, type PermKey } from './catalogue.generated'
import type { PermSet } from './set'

/** How a refused control should look (RFC section 7). */
export type Effect = 'gate' | 'lock' | 'disable' | 'hide' | 'redact' | 'meter' | 'upsell'
export type Reason = 'allowed' | 'missing_permission' | 'not_entitled'

export interface Access {
  allowed: boolean
  effect: Effect
  reason: Reason
  /** The SV-PERM-ERR code the server would answer with (for tooltips and support). */
  code: string
}

/** The plan features the business has. `undefined` = not known yet (the server still enforces). */
export type Features = Readonly<Record<string, boolean>> | undefined

export function denialCode(k: PermKey): string {
  return `SV-PERM-ERR-${String(CATALOGUE[k].codeNo).padStart(4, '0')}`
}

/** Plan first, then what the person holds: the same order the server uses. */
export function decide(held: PermSet, k: PermKey, features?: Features): Access {
  const meta = CATALOGUE[k]
  const requires = meta.requires
  if (requires && features && !features[requires]) {
    return { allowed: false, effect: 'upsell', reason: 'not_entitled', code: 'SV-PLAN-ERR-0001' }
  }
  if (!held.has(k)) {
    return { allowed: false, effect: meta.effect as Effect, reason: 'missing_permission', code: denialCode(k) }
  }
  return { allowed: true, effect: meta.effect as Effect, reason: 'allowed', code: denialCode(k) }
}

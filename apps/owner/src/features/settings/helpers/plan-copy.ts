import type { PlanView } from '../types/billing'

/**
 * Marketing copy for the plan picker, DERIVED from the plan the backend actually returns.
 *
 * `GET /plans` only carries `{code, name, prices, limits, features}` — there is no tagline or bullet
 * list on the wire (the mock fixture used to invent them, which hid a prod crash). So the copy is built
 * here from the real `limits` (-1 = unlimited) and `features`, which also keeps it correct if a plan's
 * limits change server-side.
 */

const TAGLINES: Record<string, string> = {
  starter: 'For a single small restaurant',
  pro: 'For busy restaurants growing fast',
  business: 'For large kitchens with several chefs',
}

export function planTagline(plan: Pick<PlanView, 'code'>): string {
  return TAGLINES[plan.code] ?? ''
}

function limitLine(value: number | undefined, unit: { one: string; many: string }, upTo: boolean): string | null {
  if (value === undefined || value === 0) return null
  if (value === -1) return `Unlimited ${unit.many}`
  const noun = value === 1 ? unit.one : unit.many
  return `${upTo ? 'Up to ' : ''}${value} ${noun}`
}

const FEATURE_LINES: ReadonlyArray<readonly [key: string, label: string]> = [
  ['ai_snap', 'AI Snap menu import'],
  ['csv_export', 'Full reports and CSV export'],
  ['refund_approvals', 'Refund approvals'],
  ['splits', 'Bill splitting'],
  ['priority_support', 'Priority support'],
]

/** "What's included" bullets: capacity limits first, then the features the plan switches on. */
export function planIncluded(plan: Pick<PlanView, 'limits' | 'features'>): string[] {
  const l = plan.limits ?? {}
  const lines = [
    limitLine(l['kitchens'], { one: 'kitchen', many: 'kitchens' }, false),
    limitLine(l['staff'], { one: 'staff account', many: 'staff accounts' }, true),
    limitLine(l['items'], { one: 'menu item', many: 'menu items' }, true),
    limitLine(l['categories'], { one: 'category', many: 'categories' }, true),
    limitLine(l['custom_roles'], { one: 'custom role', many: 'custom roles' }, false),
  ].filter((x): x is string => x !== null)
  const f = plan.features ?? {}
  for (const [key, label] of FEATURE_LINES) if (f[key]) lines.push(label)
  return lines
}

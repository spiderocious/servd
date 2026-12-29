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

const countLine = (n: number | undefined, one: string, many: string): string | null => {
  if (n === undefined || n === 0) return null
  if (n === -1) return `Unlimited ${many}`
  return `${n} ${n === 1 ? one : many}`
}

/**
 * "What's included" bullets. The wording mirrors the public landing page (landing-page/src/lib/plans.ts),
 * which is the source of truth for plan copy (B-02): kitchen access, waiter accounts, custom roles, the
 * reports tier, AI Snap and priority support. The numbers still come from the live `limits` / `features`.
 */
export function planIncluded(plan: Pick<PlanView, 'limits' | 'features'>): string[] {
  const l = plan.limits ?? {}
  const f = plan.features ?? {}
  const top = !!f['priority_support'] // Business: everything in Pro, plus unlimited + priority support
  const lines: (string | null)[] = [
    top ? 'Everything in Pro' : null,
    countLine(l['kitchens'], 'kitchen access', 'kitchen access'),
    countLine(l['waiters'], 'waiter account', 'waiter accounts'),
  ]
  if (!f['csv_export']) lines.push('QR ordering and payments', 'Basic reports')
  if (!top) {
    if (f['ai_snap']) lines.push('AI Snap menu')
    if (f['csv_export']) lines.push('Full reports and CSV export')
  }
  lines.push(countLine(l['custom_roles'], 'custom staff role', 'custom staff roles'))
  if (top) lines.push('Priority support')
  return lines.filter((x): x is string => x !== null)
}

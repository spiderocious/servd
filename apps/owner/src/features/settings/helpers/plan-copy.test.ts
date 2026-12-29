import { describe, expect, it } from 'vitest'
import { planIncluded, planTagline } from './plan-copy'

// The exact limits/features GET /plans returned in prod (no tagline/included on the wire).
const starter = {
  code: 'starter',
  limits: { custom_roles: 0, kitchens: 1, waiters: 2 },
  features: { ai_snap: true, csv_export: false, priority_support: false, refund_approvals: false, splits: false },
}
const business = {
  code: 'business',
  limits: { custom_roles: -1, kitchens: -1, waiters: -1 },
  features: { ai_snap: true, csv_export: true, priority_support: true, refund_approvals: true, splits: true },
}

const pro = {
  code: 'pro',
  limits: { custom_roles: 2, kitchens: 2, waiters: 4 },
  features: { ai_snap: true, csv_export: true, priority_support: false, refund_approvals: true, splits: true },
}

describe('plan copy (derived from the real /plans payload)', () => {
  it('derives bullets from limits + enabled features, never undefined', () => {
    // Mirrors the landing page copy (landing-page/src/lib/plans.ts).
    expect(planIncluded(starter)).toEqual([
      '1 kitchen access',
      '2 waiter accounts',
      'QR ordering and payments',
      'Basic reports',
      'AI Snap menu',
    ])
    expect(planIncluded(business)).toEqual([
      'Everything in Pro',
      'Unlimited kitchen access',
      'Unlimited waiter accounts',
      'Unlimited custom staff roles',
      'Priority support',
    ])
  })

  it('pro matches the landing page', () => {
    expect(planIncluded(pro)).toEqual([
      '2 kitchen access',
      '4 waiter accounts',
      'AI Snap menu',
      'Full reports and CSV export',
      '2 custom staff roles',
    ])
  })

  it('tolerates a plan with missing limits/features and an unknown code', () => {
    // No limits/features → only the always-on lines, never undefined.
    expect(planIncluded({} as never)).toEqual(['QR ordering and payments', 'Basic reports'])
    expect(planTagline({ code: 'enterprise-2030' })).toBe('')
  })
})

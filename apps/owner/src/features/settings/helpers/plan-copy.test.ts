import { describe, expect, it } from 'vitest'
import { planIncluded, planTagline } from './plan-copy'

// The exact limits/features GET /plans returned in prod (no tagline/included on the wire).
const starter = {
  code: 'starter',
  limits: { categories: 5, custom_roles: 0, items: 50, kitchens: 1, staff: 3 },
  features: { ai_snap: false, csv_export: false, priority_support: false, refund_approvals: false, splits: false },
}
const business = {
  code: 'business',
  limits: { categories: -1, custom_roles: -1, items: -1, kitchens: -1, staff: -1 },
  features: { ai_snap: true, csv_export: true, priority_support: true, refund_approvals: true, splits: true },
}

describe('plan copy (derived from the real /plans payload)', () => {
  it('derives bullets from limits + enabled features, never undefined', () => {
    expect(planIncluded(starter)).toEqual([
      '1 kitchen',
      'Up to 3 staff accounts',
      'Up to 50 menu items',
      'Up to 5 categories',
    ])
    const all = planIncluded(business)
    expect(all).toContain('Unlimited kitchens')
    expect(all).toContain('Unlimited custom roles')
    expect(all).toContain('AI Snap menu import')
    expect(all).toContain('Priority support')
  })

  it('tolerates a plan with missing limits/features and an unknown code', () => {
    expect(planIncluded({} as never)).toEqual([])
    expect(planTagline({ code: 'enterprise-2030' })).toBe('')
  })
})

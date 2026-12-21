import type { Money } from '@servd/core'

/** Business-profile fields the owner app reads (subset of business.types.go BusinessView). `logoUrl`
 * is the stored logo (null until one is uploaded) — it drives the Profile tab's logo preview and the
 * dashboard setup checklist's "logo" step. address/state/lga live on the branch, not the business. */
export interface BusinessView {
  id: string
  name: string
  slug: string
  type: string | null
  status: string
  timezone: string
  currency: string
  /** Public URL of the uploaded restaurant logo, or null if none has been set. */
  logoUrl: string | null
  createdAt: string
}

export interface ProfileInput {
  name: string
  type: string | null
  timezone: string
  /** The stored logo's publicUrl (null = no logo). PATCH /owner/business/profile submits the WHOLE
   * object and treats an absent/null field as a clear, so this is always sent — seeded from the
   * current profile and round-tripped on every save — and only changed by the upload / remove action.
   */
  logoUrl: string | null
}

export interface BranchView {
  id: string
  businessId: string
  name: string
  address: string | null
  state: string | null
  lga: string | null
  isDefault: boolean
  status: string
  createdAt: string
}

/** Opaque jsonb blob the owner app owns the shape of — the Preferences tab round-trips its own shape. */
export interface SettingsView {
  businessId: string
  settings: Record<string, unknown>
  updatedAt: string
}

export type TaxCalc = 'percent' | 'fixed'
export type TaxChargeType = 'on_top' | 'included'
export type TaxAppliesTo = 'all' | 'dine_in' | 'counter' | 'drinks'

export interface TaxRuleView {
  id: string
  branchId: string | null
  name: string
  rateBps: number
  fixedMinor: number
  calc: TaxCalc
  type: TaxChargeType
  appliesTo: TaxAppliesTo
  active: boolean
  regNumber: string | null
  showOnReceipt: boolean
  version: number
}

export interface TaxRuleInput {
  branchId?: string | null
  name: string
  rateBps: number
  fixedMinor: number
  calc: TaxCalc
  type: TaxChargeType
  appliesTo: TaxAppliesTo
  active: boolean
  regNumber?: string | null
  showOnReceipt: boolean
}

export interface TaxLine {
  ruleId: string
  name: string
  type: TaxChargeType
  amount: Money
  showOnReceipt: boolean
}

export interface TaxComputation {
  subtotal: Money
  lines: TaxLine[]
  taxTotal: Money
  total: Money
}

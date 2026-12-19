import type { Money } from '@servd/core'

/** Real business-profile fields only (business.types.go ProfileInput/BusinessView): no
 * legalName/email/phone/address — address/state/lga live on the branch, not the business. */
export interface BusinessView {
  id: string
  name: string
  slug: string
  type: string | null
  status: string
  timezone: string
  currency: string
  createdAt: string
}

export interface ProfileInput {
  name: string
  type: string | null
  timezone: string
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

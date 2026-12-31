import type { Money } from '@servd/core'

export interface PartnerView {
  id: string
  email: string
  name: string
  workDescription: string
  legalName: string
  phone: string
  address: string
  logoUrl: string
  loginAlerts: boolean
  status: string
  createdAt: string
}

export interface SessionView {
  token: string
  expiresAt: string
  partner: PartnerView
}

/** The lifecycle of a referred restaurant, used for the status pill + the dashboard tabs. */
export type RestaurantStatus = 'setting-up' | 'on-trial' | 'active' | 'ended'

export interface RestaurantRow {
  id: string
  name: string
  reference: string
  joinedAt: string
  yourShare: Money
  servdFees: Money
  status: RestaurantStatus
}

export interface MonthPoint {
  month: string
  amount: Money
}

export interface DashboardView {
  available: Money
  earnedThisMonth: Money
  lifetime: Money
  paidOut: Money
  paidOutCount: number
  referralCode: string
  referralLink: string
  rateBps: number
  restaurantCount: number
  restaurants: RestaurantRow[]
  monthlyEarnings: MonthPoint[]
}

export interface PayoutAccount {
  id: string
  bankCode: string
  accountMasked: string
  accountName: string
  verified: boolean
  isDefault: boolean
  addedAt: string
}

export interface PayoutRow {
  id: string
  reference: string
  amount: Money
  status: 'processing' | 'completed' | 'failed'
  toAccount: string
  earnedIn: string
  createdAt: string
}

export interface PayoutBalance {
  available: Money
}

export interface PinStatus {
  hasPin: boolean
  changedAt?: string
}

export interface SecurityStatus {
  twoFactorEnabled: boolean
  loginAlerts: boolean
}

export interface TotpEnrol {
  secret: string
  provisioningUri: string
}

export interface TotpEnabled {
  backupCodes: string[]
}

export interface Device {
  id: string
  label: string
  location: string
  lastUsedAt: string
  current: boolean
}

export interface ResolvedAccount {
  accountName: string
}

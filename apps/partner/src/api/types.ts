import type { Money } from '@servd/core'

export interface PartnerView {
  id: string
  email: string
  name: string
  workDescription: string
  status: string
  createdAt: string
}

export interface SessionView {
  token: string
  expiresAt: string
  partner: PartnerView
}

export interface RestaurantRow {
  id: string
  name: string
  joinedAt: string
}

export interface DashboardView {
  available: Money
  earnedThisMonth: Money
  lifetime: Money
  referralCode: string
  referralLink: string
  restaurantCount: number
  restaurants: RestaurantRow[]
}

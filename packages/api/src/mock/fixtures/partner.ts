/**
 * Mock fixtures for the referral-partner app (sprint 019 F2): login (email → OTP) and the referrals
 * dashboard. Lets the partner app render in mock mode without a backend.
 *
 * Endpoints (relative to `/api/v1`, see `EP.PARTNER_*`):
 *   POST /partner/login/start   → {} (code "sent")
 *   POST /partner/login/verify  → SessionView (token + partner)
 *   GET  /partner/me            → PartnerView
 *   GET  /partner/dashboard     → DashboardView
 */

import { registerMocks } from '../mock-registry'

interface Money {
  amount: number
  currencyCode: string
}
const ngn = (amount: number): Money => ({ amount, currencyCode: 'NGN' })

const PARTNER = {
  id: 'ptnr_hello_ibadan',
  email: 'hello@helloibadan.ng',
  name: 'HelloIbadan',
  workDescription: 'Food & lifestyle community in Ibadan',
  status: 'active',
  createdAt: '2026-10-01T00:00:00Z',
}

const MOCK_PARTNER_TOKEN = 'mock-partner-token'

/** A dashboard with a couple of referred restaurants (the populated state). */
const DASHBOARD_POPULATED = {
  available: ngn(4820000),
  earnedThisMonth: ngn(1250000),
  lifetime: ngn(9640000),
  referralCode: 'HELLO7KX',
  referralLink: 'https://partners.getservd.io/r/HELLO7KX',
  restaurantCount: 3,
  restaurants: [
    { id: 'biz_ofada', name: 'Ofada House', joinedAt: '2026-10-02T00:00:00Z' },
    { id: 'biz_amala', name: 'Amala Spot', joinedAt: '2026-11-14T00:00:00Z' },
    { id: 'biz_suya', name: 'Suya King', joinedAt: '2026-12-20T00:00:00Z' },
  ],
}

const ACCOUNTS = [
  { id: 'acc_1', bankCode: '058', accountMasked: '••••4567', accountName: 'HelloIbadan Ltd', verified: true, isDefault: true },
]

const PAYOUTS = [
  { id: 'po_1', amount: ngn(1250000), status: 'completed', createdAt: '2026-12-01T09:00:00Z' },
  { id: 'po_2', amount: ngn(980000), status: 'processing', createdAt: '2026-12-28T09:00:00Z' },
]

registerMocks([
  { method: 'POST', pattern: '/partner/signup', handler: () => PARTNER },
  { method: 'POST', pattern: '/partner/login/start', handler: () => ({}) },
  {
    method: 'POST',
    pattern: '/partner/login/verify',
    handler: () => ({
      token: MOCK_PARTNER_TOKEN,
      expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
      partner: PARTNER,
    }),
  },
  { method: 'GET', pattern: '/partner/me', handler: () => PARTNER },
  { method: 'GET', pattern: '/partner/dashboard', handler: () => DASHBOARD_POPULATED },
  { method: 'PATCH', pattern: '/partner/profile', handler: () => PARTNER },
  // payouts
  { method: 'GET', pattern: '/partner/payout-balance', handler: () => ({ available: ngn(4820000) }) },
  { method: 'GET', pattern: '/partner/payouts', handler: () => PAYOUTS },
  { method: 'GET', pattern: '/partner/payout-accounts', handler: () => ACCOUNTS },
  { method: 'POST', pattern: '/partner/payout-accounts', handler: () => ACCOUNTS[0] },
  { method: 'PATCH', pattern: '/partner/payout-accounts/:id/default', handler: () => null },
  { method: 'POST', pattern: '/partner/resolve-account', handler: () => ({ accountName: 'HelloIbadan Ltd' }) },
  { method: 'GET', pattern: '/partner/payout-pin', handler: () => ({ hasPin: true }) },
  { method: 'PUT', pattern: '/partner/payout-pin', handler: () => ({ hasPin: true }) },
  { method: 'POST', pattern: '/partner/payouts', handler: () => ({ id: 'po_new', amount: ngn(500000), status: 'processing', createdAt: new Date().toISOString() }) },
])

/** The mock partner token (the app seeds it so the dashboard renders signed-in). */
export const MOCK_PARTNER_TOKEN_VALUE = MOCK_PARTNER_TOKEN

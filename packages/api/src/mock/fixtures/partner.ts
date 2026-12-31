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

registerMocks([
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
])

/** The mock partner token (the app seeds it so the dashboard renders signed-in). */
export const MOCK_PARTNER_TOKEN_VALUE = MOCK_PARTNER_TOKEN

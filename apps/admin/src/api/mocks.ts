/**
 * Admin console mock fixtures. When `VITE_USE_MOCK` is on, these resolve every `/admin/*` request
 * from an in-memory store with realistic data and the real response envelope — so screens render,
 * mutate, and re-fetch exactly as they will against the live backend. Registered via the shared mock
 * registry (`registerMock`/`mockError` from `@servd/api`); `installAdminMocks()` is called once at
 * startup (main.tsx).
 *
 * Data mirrors the backend wire shapes (admin.types.go) and reuses real role→perm maps (perms.go) and
 * real SV-… code identities so the codes registry looks authentic. Mutations update the store in place
 * and GETs return fresh copies, so react-query re-renders after a write.
 */
import { registerMock, mockError } from '@servd/api'
import type {
  AdminView,
  AuditView,
  BusinessDetailView,
  BusinessPage,
  BusinessRow,
  CodeView,
  CreateAdminReq,
  DashboardView,
  FlagView,
  ProviderView,
  SessionView,
  SetFlagReq,
  SuspendReq,
  SwitchProviderReq,
  UpdateAdminReq,
} from './types'

let installed = false

/* ── Role → perms (mirror of platform/auth/perms.go AdminRolePerms) ── */
const ROLE_PERMS: Record<string, string[]> = {
  super_admin: [
    'admin:config',
    'admin:providers',
    'admin:businesses',
    'admin:users',
    'admin:money',
    'admin:dashboards',
    'admin:call-reasons',
  ],
  support: ['admin:businesses', 'admin:users', 'admin:dashboards', 'admin:call-reasons'],
  finance_ops: ['admin:money', 'admin:businesses', 'admin:dashboards'],
  read_only: ['admin:dashboards'],
}

/**
 * A fake aud:admin JWT so `decodeAudience` reads `admin`. Not signed — the mock apiClient never
 * verifies; this only has to carry `{"aud":"admin"}` in its payload segment.
 */
export function fakeAdminToken(email: string): string {
  const header = b64url(JSON.stringify({ alg: 'none', typ: 'JWT' }))
  const payload = b64url(JSON.stringify({ aud: 'admin', sub: email, iat: Math.floor(Date.now() / 1000) }))
  return `${header}.${payload}.mock`
}
function b64url(s: string): string {
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/* ── Operators ── */
const OPERATORS: AdminView[] = [
  {
    id: 'op_super_01',
    email: 'ops@servd.africa',
    name: 'Ada Okoro',
    role: 'super_admin',
    perms: ROLE_PERMS.super_admin!,
    active: true,
    createdAt: '2026-09-01T09:00:00.000Z',
    lastSeenAt: '2026-12-19T08:40:00.000Z',
  },
  {
    id: 'op_support_02',
    email: 'tunde.support@servd.africa',
    name: 'Tunde Balogun',
    role: 'support',
    perms: ROLE_PERMS.support!,
    active: true,
    createdAt: '2026-10-12T10:30:00.000Z',
    lastSeenAt: '2026-12-18T16:05:00.000Z',
  },
  {
    id: 'op_finance_03',
    email: 'finance@servd.africa',
    name: 'Chioma Eze',
    role: 'finance_ops',
    perms: ROLE_PERMS.finance_ops!,
    active: true,
    createdAt: '2026-11-02T11:15:00.000Z',
    lastSeenAt: '2026-12-19T07:20:00.000Z',
  },
  {
    id: 'op_readonly_04',
    email: 'analyst@servd.africa',
    name: 'Bola Adeyemi',
    role: 'read_only',
    perms: ROLE_PERMS.read_only!,
    active: false,
    createdAt: '2026-11-20T14:00:00.000Z',
  },
]

/** The signed-in operator for the mock session — a super admin so every nav item is reachable in dev. */
const ME = OPERATORS[0]!
/** The mock operator's email, exported so the app root can seed an aud:admin session before render. */
export const MOCK_ADMIN_EMAIL = ME.email
let opSeq = OPERATORS.length

/* ── Businesses ── */
const PLANS = [
  { code: 'starter', name: 'Starter' },
  { code: 'growth', name: 'Growth' },
  { code: 'business', name: 'Business' },
] as const
const SUB_STATUSES = ['trialing', 'active', 'past_due'] as const
const NAMES = [
  'Mama Put Kitchen', 'The Yellow Chilli', 'Ofada Boy', 'Jollof & Co', 'Terra Kulture Café',
  'Bukka Hut Ikeja', 'Cactus Restaurant', 'Nkoyo', 'RSVP Lagos', 'Shiro',
  'Ko-Ko Dome', 'Yakoyo', 'The Place', 'Chicken Republic VI', 'Sweet Sensation',
  'Debonairs Lekki', 'Address Home', 'Ikoyi Grill', 'Craft Gourmet', 'Zen Garden',
  'Bature Brewery', 'La Taverna', 'Ocean Basket', 'Hard Rock Café', 'Spice Route',
  'Danfo Bistro', 'The Lagos Continental', 'Eric Kayser', 'Johnny Rockets', 'Marco Polo',
  'Villa Medici', 'Cafe Neo', 'Art Cafe', 'Grills by Williams', 'Buka Hut Yaba',
] as const

const BUSINESSES: BusinessDetailView[] = NAMES.map((name, i) => {
  const suspended = i % 9 === 4 // ~4 suspended across the set
  const plan = PLANS[i % PLANS.length]!
  const sub = SUB_STATUSES[i % SUB_STATUSES.length]!
  const createdDays = 30 + i * 9
  const createdAt = daysAgo(createdDays)
  return {
    id: `biz_${String(i + 1).padStart(4, '0')}`,
    name,
    slug: slugify(name),
    type: i % 3 === 0 ? 'restaurant' : i % 3 === 1 ? 'cafe' : 'quick_service',
    status: suspended ? 'suspended' : 'active',
    currency: 'NGN',
    timezone: 'Africa/Lagos',
    createdAt,
    planCode: plan.code,
    planName: plan.name,
    subscriptionStatus: suspended ? 'past_due' : sub,
    subscriptionCycle: i % 2 === 0 ? 'monthly' : 'annual',
    currentPeriodEnd: daysAhead(14 - (i % 20)),
    trialEndsAt: sub === 'trialing' ? daysAhead(7 - (i % 7)) : undefined,
    suspendedReason: suspended ? 'Chargeback ratio above threshold — under review.' : undefined,
    suspendedAt: suspended ? daysAgo(3 + (i % 5)) : undefined,
  }
})

function toRow(b: BusinessDetailView): BusinessRow {
  return {
    id: b.id,
    name: b.name,
    slug: b.slug,
    status: b.status,
    currency: b.currency,
    createdAt: b.createdAt,
    planCode: b.planCode,
    planName: b.planName,
    subscriptionStatus: b.subscriptionStatus,
    suspendedReason: b.suspendedReason,
    suspendedAt: b.suspendedAt,
  }
}

/* ── Config flags ── */
const FLAGS: FlagView[] = [
  { key: 'guest_ordering_enabled', value: 'true', label: 'Guest ordering enabled' },
  { key: 'ai_snap_enabled', value: 'true', label: 'AI Snap menu extraction' },
  { key: 'platform_fee_bps', value: '150', label: 'Platform fee (basis points)' },
  { key: 'payout_min_minor', value: '500000', label: 'Minimum payout (kobo)' },
  { key: 'refund_window_days', value: '30', label: 'Refund window (days)' },
  { key: 'signup_trial_days', value: '14', label: 'Signup trial length (days)' },
  { key: 'maintenance_mode', value: 'false', label: 'Maintenance mode' },
]

/* ── Providers ── */
const PROVIDERS: ProviderView[] = [
  { capability: 'card', active: 'paystack', available: ['paystack', 'payshiga', 'mock'] },
  { capability: 'transfer', active: 'payshiga', available: ['payshiga', 'bachs', 'mock'] },
  { capability: 'payout', active: 'payshiga', available: ['payshiga', 'bachs', 'mock'] },
]

/* ── Dashboard (derived from the business store so the numbers agree) ── */
function dashboard(): DashboardView {
  const total = BUSINESSES.length
  const suspended = BUSINESSES.filter((b) => b.status === 'suspended').length
  const trialing = BUSINESSES.filter((b) => b.subscriptionStatus === 'trialing').length
  const pastDue = BUSINESSES.filter((b) => b.subscriptionStatus === 'past_due').length
  return {
    businessesTotal: total,
    businessesActive: total - suspended,
    businessesSuspended: suspended,
    subscriptionsTrialing: trialing,
    subscriptionsActive: total - trialing - pastDue,
    subscriptionsPastDue: pastDue,
    payoutsPending: 6,
    payoutsProcessing: 2,
  }
}

/* ── Codes registry (real SV-… identities) ── */
const CODES: CodeView[] = [
  { identity: 'SV-AUTH-ERR-0001', messageKey: 'auth.unauthorized', severity: 'error', httpStatus: 401, message: 'You need to sign in to continue.' },
  { identity: 'SV-AUTH-ERR-0110', messageKey: 'auth.role.limit', severity: 'warn', httpStatus: 422, message: 'Role limit reached.' },
  { identity: 'SV-REQ-ERR-0400', messageKey: 'request.malformed', severity: 'error', httpStatus: 400, message: 'The request could not be read.' },
  { identity: 'SV-REQ-ERR-0422', messageKey: 'request.validation', severity: 'warn', httpStatus: 422, message: 'Some fields need attention.' },
  { identity: 'SV-REQ-ERR-0500', messageKey: 'request.server', severity: 'error', httpStatus: 500, message: 'Something went wrong on our end.' },
  { identity: 'SV-ORDER-OK-0001', messageKey: 'order.placed', severity: 'success', httpStatus: 201, message: 'Order placed.' },
  { identity: 'SV-ORDER-ERR-0404', messageKey: 'order.not_found', severity: 'error', httpStatus: 404, message: 'Order not found.' },
  { identity: 'SV-PAY-OK-0001', messageKey: 'payment.captured', severity: 'success', httpStatus: 200, message: 'Payment captured.' },
  { identity: 'SV-PAY-ERR-0402', messageKey: 'payment.declined', severity: 'error', httpStatus: 402, message: 'The payment was declined.' },
  { identity: 'SV-PAY-ERR-0409', messageKey: 'payment.duplicate', severity: 'warn', httpStatus: 409, message: 'This payment was already processed.' },
  { identity: 'SV-PAYOUT-OK-0001', messageKey: 'payout.queued', severity: 'success', httpStatus: 202, message: 'Payout queued.' },
  { identity: 'SV-PAYOUT-ERR-0003', messageKey: 'payout.insufficient', severity: 'error', httpStatus: 422, message: 'Insufficient balance for this payout.' },
  { identity: 'SV-REFUND-OK-0001', messageKey: 'refund.issued', severity: 'success', httpStatus: 200, message: 'Refund issued.' },
  { identity: 'SV-REFUND-ERR-0410', messageKey: 'refund.window_closed', severity: 'warn', httpStatus: 422, message: 'The refund window has closed.' },
  { identity: 'SV-SUB-ERR-0001', messageKey: 'subscription.past_due', severity: 'warn', httpStatus: 402, message: 'The subscription is past due.' },
  { identity: 'SV-BIZ-ERR-0423', messageKey: 'business.suspended', severity: 'error', httpStatus: 423, message: 'This business is suspended.' },
  { identity: 'SV-TAX-ERR-0404', messageKey: 'tax.not_found', severity: 'error', httpStatus: 404, message: 'Tax rule not found.' },
  { identity: 'SV-MENU-OK-0002', messageKey: 'menu.published', severity: 'success', httpStatus: 200, message: 'Menu published.' },
]

/* ── Audit log ── */
const AUDIT_ACTIONS = [
  'business.suspend', 'business.reactivate', 'money.refund', 'money.payout_retry',
  'config.set', 'provider.switch', 'operator.create', 'operator.update',
] as const
const AUDIT: AuditView[] = Array.from({ length: 36 }, (_, i) => {
  const action = AUDIT_ACTIONS[i % AUDIT_ACTIONS.length]!
  const actor = OPERATORS[i % OPERATORS.length]!
  const biz = BUSINESSES[i % BUSINESSES.length]!
  return {
    id: `aud_${String(1000 + i)}`,
    businessId: action.startsWith('operator') || action.startsWith('config') || action.startsWith('provider') ? undefined : biz.id,
    actorId: actor.id,
    actorRole: actor.role,
    action,
    details: detailsFor(action, biz),
    where: '102.89.x.x',
    at: minutesAgo(i * 47 + 5),
  }
})
function detailsFor(action: string, biz: BusinessDetailView): Record<string, unknown> {
  switch (action) {
    case 'business.suspend':
      return { businessName: biz.name, reason: 'Chargeback ratio above threshold' }
    case 'business.reactivate':
      return { businessName: biz.name }
    case 'money.refund':
      return { businessName: biz.name, amountMinor: 450000, currency: 'NGN', paymentId: 'pay_93f1' }
    case 'money.payout_retry':
      return { businessName: biz.name, payoutId: 'po_55ab' }
    case 'config.set':
      return { key: 'platform_fee_bps', from: '150', to: '175' }
    case 'provider.switch':
      return { capability: 'card', from: 'payshiga', to: 'paystack' }
    case 'operator.create':
      return { email: 'new.op@servd.africa', role: 'support' }
    default:
      return { role: 'finance_ops', active: true }
  }
}

/* ── Register handlers ── */
export function installAdminMocks(): void {
  if (installed) return
  installed = true

  // Auth (public)
  registerMock('POST', '/admin/auth/login', ({ body }) => {
    const email = ((body ?? {}) as { email?: string }).email?.trim()
    if (!email) throw mockError({ status: 422, code: 'SV-REQ-ERR-0422', message: 'An email is required.' })
    // OTP started — the verify step accepts any 6-digit code in mock mode (dev OTP is 000000).
    return {}
  })
  registerMock('POST', '/admin/auth/verify', ({ body }): SessionView => {
    const req = (body ?? {}) as { email?: string; code?: string }
    if (!req.code || req.code.length < 6) {
      throw mockError({ status: 422, code: 'SV-REQ-ERR-0422', message: 'Enter the 6-digit code.' })
    }
    const token = fakeAdminToken(ME.email)
    return { token, expiresAt: daysAhead(1), admin: { ...ME } }
  })
  registerMock('GET', '/admin/me', (): AdminView => ({ ...ME }))

  // Config
  registerMock('GET', '/admin/config', (): FlagView[] => FLAGS.map((f) => ({ ...f })))
  registerMock('PUT', '/admin/config', ({ body }): FlagView => {
    const req = (body ?? {}) as SetFlagReq
    const flag = FLAGS.find((f) => f.key === req.key)
    if (!flag) throw mockError({ status: 404, code: 'SV-REQ-ERR-0422', message: 'Unknown flag.' })
    flag.value = req.value
    return { ...flag }
  })

  // Providers
  registerMock('GET', '/admin/providers', (): ProviderView[] => PROVIDERS.map((p) => ({ ...p, available: [...p.available] })))
  registerMock('PUT', '/admin/providers', ({ body }): ProviderView => {
    const req = (body ?? {}) as SwitchProviderReq
    const prov = PROVIDERS.find((p) => p.capability === req.capability)
    if (!prov) throw mockError({ status: 404, code: 'SV-REQ-ERR-0422', message: 'Unknown capability.' })
    if (!prov.available.includes(req.name)) {
      throw mockError({ status: 422, code: 'SV-REQ-ERR-0422', message: 'That provider is not available for this capability.' })
    }
    prov.active = req.name
    return { ...prov, available: [...prov.available] }
  })

  // Businesses
  registerMock('GET', '/admin/businesses', ({ path }): BusinessPage => {
    const q = new URLSearchParams(path.split('?')[1] ?? '')
    const search = (q.get('search') ?? '').toLowerCase().trim()
    const status = q.get('status') ?? ''
    const page = Math.max(1, Number(q.get('page')) || 1)
    const size = Math.max(1, Number(q.get('size')) || 10)
    let filtered = BUSINESSES.map(toRow)
    if (status) filtered = filtered.filter((b) => b.status === status)
    if (search) filtered = filtered.filter((b) => b.name.toLowerCase().includes(search) || b.slug.includes(search))
    const total = filtered.length
    const start = (page - 1) * size
    return { items: filtered.slice(start, start + size), total, page, size }
  })
  registerMock('GET', '/admin/businesses/:id', ({ params }): BusinessDetailView => {
    const b = BUSINESSES.find((x) => x.id === params.id)
    if (!b) throw mockError({ status: 404, code: 'SV-ORDER-ERR-0404', message: 'Business not found.' })
    return { ...b }
  })
  registerMock('POST', '/admin/businesses/:id/suspend', ({ params, body }): BusinessDetailView => {
    const b = BUSINESSES.find((x) => x.id === params.id)
    if (!b) throw mockError({ status: 404, code: 'SV-ORDER-ERR-0404', message: 'Business not found.' })
    const reason = ((body ?? {}) as SuspendReq).reason?.trim()
    if (!reason) throw mockError({ status: 422, code: 'SV-REQ-ERR-0422', message: 'A suspension reason is required.' })
    b.status = 'suspended'
    b.suspendedReason = reason
    b.suspendedAt = new Date().toISOString()
    return { ...b }
  })
  registerMock('POST', '/admin/businesses/:id/reactivate', ({ params }): BusinessDetailView => {
    const b = BUSINESSES.find((x) => x.id === params.id)
    if (!b) throw mockError({ status: 404, code: 'SV-ORDER-ERR-0404', message: 'Business not found.' })
    b.status = 'active'
    b.suspendedReason = undefined
    b.suspendedAt = undefined
    return { ...b }
  })

  // Money ops
  registerMock('POST', '/admin/money/refund', ({ body }) => {
    const req = (body ?? {}) as { businessId?: string; paymentId?: string; amountMinor?: number }
    if (!req.businessId || !req.paymentId) {
      throw mockError({ status: 422, code: 'SV-REQ-ERR-0422', message: 'Business and payment are required.' })
    }
    return { ok: true, refundId: `ref_${Date.now()}`, amountMinor: req.amountMinor ?? 0 }
  })
  registerMock('POST', '/admin/money/payout-retry', ({ body }) => {
    const req = (body ?? {}) as { businessId?: string; payoutId?: string }
    if (!req.businessId || !req.payoutId) {
      throw mockError({ status: 422, code: 'SV-REQ-ERR-0422', message: 'Business and payout are required.' })
    }
    return { ok: true, payoutId: req.payoutId, status: 'processing' }
  })

  // Wallet console (sprint 015) — Servd's own balances, a wallet by account number, top-up, freeze.
  const money = (amount: number) => ({ amount, currency: 'NGN', currencyCode: 'NGN' })
  type MockWallet = {
    id: string; accountNo: string; ownerType: string; ownerId: string | null; kind: string
    type: string; balanceMinor: number; status: string; band: string; createdAt: string
  }
  const WALLETS: MockWallet[] = [
    { id: 'w1', accountNo: '9000000019', ownerType: 'platform', ownerId: null, kind: 'fee_revenue', type: 'income', balanceMinor: 482040000, status: 'active', band: '9', createdAt: '2026-12-01T00:00:00Z' },
    { id: 'w2', accountNo: '9000000027', ownerType: 'platform', ownerId: null, kind: 'tax_held', type: 'liability', balanceMinor: 191200000, status: 'active', band: '9', createdAt: '2026-12-01T00:00:00Z' },
    { id: 'w3', accountNo: '9000000035', ownerType: 'platform', ownerId: null, kind: 'subscription_revenue', type: 'income', balanceMinor: 240000000, status: 'active', band: '9', createdAt: '2026-12-01T00:00:00Z' },
    { id: 'w4', accountNo: '9000000043', ownerType: 'platform', ownerId: null, kind: 'provider_clearing', type: 'clearing', balanceMinor: 312000000, status: 'active', band: '9', createdAt: '2026-12-01T00:00:00Z' },
    { id: 'w5', accountNo: '9000000050', ownerType: 'platform', ownerId: null, kind: 'payout_clearing', type: 'clearing', balanceMinor: 86000000, status: 'active', band: '9', createdAt: '2026-12-01T00:00:00Z' },
    { id: 'w6', accountNo: '9000000068', ownerType: 'platform', ownerId: null, kind: 'platform_funding', type: 'income', balanceMinor: 25000000, status: 'active', band: '9', createdAt: '2026-12-01T00:00:00Z' },
    { id: 'w7', accountNo: '1000000427', ownerType: 'business', ownerId: 'biz_peppersoup', kind: 'available', type: 'settlement', balanceMinor: 128465000, status: 'active', band: '1', createdAt: '2026-12-10T00:00:00Z' },
    { id: 'w8', accountNo: '2000000423', ownerType: 'business', ownerId: 'biz_peppersoup', kind: 'pending', type: 'settlement', balanceMinor: 31240000, status: 'active', band: '2', createdAt: '2026-12-10T00:00:00Z' },
  ]
  const toView = (w: MockWallet) => ({
    id: w.id, accountNo: w.accountNo, ownerType: w.ownerType, ownerId: w.ownerId, kind: w.kind,
    type: w.type, balance: money(w.balanceMinor), status: w.status, band: w.band, createdAt: w.createdAt,
  })
  registerMock('GET', '/admin/money/overview', () => ({
    wallets: WALLETS.filter((w) => w.ownerType === 'platform').map(toView),
  }))
  registerMock('GET', '/admin/money/wallets/:accountNo', ({ params }) => {
    const w = WALLETS.find((x) => x.accountNo === params.accountNo)
    if (!w) throw mockError({ status: 404, code: 'SV-WALLET-ERR-0010', message: "We couldn't find that wallet." })
    return {
      wallet: toView(w),
      feed: [
        { lineId: 'l1', journalId: 'j1', journalKind: 'settlement', direction: 'credit', amount: money(4850000), memo: 'settlement sweep', orderId: null, paymentId: null, createdAt: '2026-12-22T14:02:00Z' },
        { lineId: 'l2', journalId: 'j2', journalKind: 'payout', direction: 'debit', amount: money(85000000), memo: 'payout', orderId: null, paymentId: null, createdAt: '2026-12-22T12:20:00Z' },
      ],
    }
  })
  registerMock('POST', '/admin/money/top-up', ({ body }) => {
    const req = (body ?? {}) as { accountNo?: string; amountMinor?: number; reason?: string }
    const w = WALLETS.find((x) => x.accountNo === req.accountNo)
    if (!w) throw mockError({ status: 404, code: 'SV-WALLET-ERR-0010', message: "We couldn't find that wallet." })
    if (!req.amountMinor || req.amountMinor <= 0) {
      throw mockError({ status: 422, code: 'SV-WALLET-ERR-0003', message: 'Enter a valid amount.' })
    }
    w.balanceMinor += req.amountMinor
    return toView(w)
  })
  registerMock('POST', '/admin/money/wallets/:accountNo/freeze', ({ params, body }) => {
    const w = WALLETS.find((x) => x.accountNo === params.accountNo)
    if (!w) throw mockError({ status: 404, code: 'SV-WALLET-ERR-0010', message: "We couldn't find that wallet." })
    const req = (body ?? {}) as { frozen?: boolean }
    w.status = req.frozen ? 'frozen' : 'active'
    return toView(w)
  })

  // Dashboard / codes / audit
  registerMock('GET', '/admin/ops/dashboard', (): DashboardView => dashboard())
  registerMock('GET', '/admin/codes', (): CodeView[] => CODES.map((c) => ({ ...c })))
  registerMock('GET', '/admin/codes/:code', ({ params }): CodeView => {
    const c = CODES.find((x) => x.identity.toLowerCase() === (params.code ?? '').toLowerCase())
    if (!c) throw mockError({ status: 404, code: 'SV-ORDER-ERR-0404', message: 'Code not found.' })
    return { ...c }
  })
  registerMock('GET', '/admin/audit', ({ path }): AuditView[] => {
    const q = new URLSearchParams(path.split('?')[1] ?? '')
    const businessId = q.get('businessId') ?? ''
    const action = q.get('action') ?? ''
    const limit = Number(q.get('limit')) || 50
    let rows = AUDIT.map((a) => ({ ...a }))
    if (businessId) rows = rows.filter((a) => a.businessId === businessId)
    if (action) rows = rows.filter((a) => a.action === action)
    return rows.slice(0, limit)
  })

  // Operators
  registerMock('GET', '/admin/operators', (): AdminView[] => OPERATORS.map((o) => ({ ...o, perms: [...o.perms] })))
  registerMock('POST', '/admin/operators', ({ body }): AdminView => {
    const req = (body ?? {}) as CreateAdminReq
    if (!req.email?.trim()) throw mockError({ status: 422, code: 'SV-REQ-ERR-0422', message: 'An email is required.' })
    if (!req.role || !ROLE_PERMS[req.role]) {
      throw mockError({ status: 422, code: 'SV-REQ-ERR-0422', message: 'Pick a valid role.' })
    }
    if (OPERATORS.some((o) => o.email.toLowerCase() === req.email.toLowerCase())) {
      throw mockError({ status: 409, code: 'SV-PAY-ERR-0409', message: 'An operator with that email already exists.' })
    }
    opSeq += 1
    const created: AdminView = {
      id: `op_new_${opSeq}`,
      email: req.email.trim(),
      name: req.name?.trim() || '',
      role: req.role,
      perms: [...ROLE_PERMS[req.role]!],
      active: true,
      createdAt: new Date().toISOString(),
    }
    OPERATORS.push(created)
    return { ...created, perms: [...created.perms] }
  })
  registerMock('PATCH', '/admin/operators/:id', ({ params, body }): AdminView => {
    const o = OPERATORS.find((x) => x.id === params.id)
    if (!o) throw mockError({ status: 404, code: 'SV-ORDER-ERR-0404', message: 'Operator not found.' })
    const req = (body ?? {}) as UpdateAdminReq
    if (req.role !== undefined) {
      if (!ROLE_PERMS[req.role]) throw mockError({ status: 422, code: 'SV-REQ-ERR-0422', message: 'Pick a valid role.' })
      o.role = req.role
      o.perms = [...ROLE_PERMS[req.role]!]
    }
    if (req.active !== undefined) o.active = req.active
    return { ...o, perms: [...o.perms] }
  })
}

/* ── date + string helpers ── */
function daysAgo(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString()
}
function daysAhead(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString()
}
function minutesAgo(n: number): string {
  const d = new Date()
  d.setMinutes(d.getMinutes() - n)
  return d.toISOString()
}
function slugify(s: string): string {
  return s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

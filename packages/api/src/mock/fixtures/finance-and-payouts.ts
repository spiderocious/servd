/**
 * Mock fixtures for the owner Finance cluster: the cross-branch sales archive, a sale's full detail
 * and payments, refunds, and the payout flow (balance, accounts, requests).
 *
 *   GET   /owner/orders[?cursor=]        → ArchiveView         (cursor-paginated, 8/page)
 *   GET   /staff/orders/:id              → OrderView           (full order for the sale drawer)
 *   GET   /staff/orders/:id/payments     → PaymentView[]
 *   POST  /staff/payments/refund         → PaymentView         ({ paymentId } → status refunded)
 *   GET   /owner/payout-balance          → PayoutBalance
 *   GET   /owner/payouts                 → Payout[]
 *   POST  /owner/payouts                 → Payout              ({ accountId, amountMinor })
 *   POST  /owner/payouts/:id/approve     → Payout
 *   POST  /owner/payouts/:id/reject      → Payout
 *   GET   /owner/payout-accounts         → PayoutAccount[]
 *   POST  /owner/payout-accounts         → AddAccountChallenge ({ bankCode, accountNumber, makeDefault }) — step 1, saves NOTHING
 *   POST  /owner/payout-accounts/confirm → PayoutAccount       ({ challengeId, code }) — step 2; mock code is 123456
 *   POST  /owner/payout-accounts/resend  → AddAccountChallenge ({ challengeId })
 *   PATCH /owner/payout-accounts/:id/default → PayoutAccount
 *   GET   /ref/banks                     → Bank[]
 *   POST  /owner/resolve-account         → NameEnquiry         ({ bankCode, accountNumber })
 *
 * Archive + payout state is in-module and mutable so refunds / approvals / new accounts persist for
 * the session. GET list handlers return fresh copies so react-query re-renders after a mutation.
 */
import type { Money } from '@servd/core'

import { registerMocks, mockError, type MockContext } from '../mock-registry'

type OrderStatus = 'incoming' | 'preparing' | 'ready' | 'served' | 'voided'
type PaymentState = 'unpaid' | 'paid' | 'refunded' | 'partial'
type PaymentMethod = 'card' | 'transfer' | 'ussd' | 'cash'
type PaymentStatus = 'pending' | 'successful' | 'failed' | 'refunded' | 'partial'
type PayoutStatus = 'requested' | 'approved' | 'processing' | 'completed' | 'failed' | 'rejected'

interface ArchiveOrderView {
  id: string
  ref: string
  branchId: string
  tableId: string | null
  status: OrderStatus
  paymentState: PaymentState
  total: Money
  placedAt: string
}

interface OrderLineView {
  id: string
  itemId: string
  itemName: string
  variationLabel: string | null
  sideLabels: string[]
  qty: number
  unitPrice: Money
  lineTotal: Money
  note: string | null
}

interface OrderView {
  id: string
  ref: string
  branchId: string
  tableId: string | null
  status: OrderStatus
  paymentState: PaymentState
  paymentMode: string
  subtotal: Money
  discount: Money
  serviceCharge: Money
  taxTotal: Money
  total: Money
  taxLines: { name: string; rate: number; amountMinor: number }[]
  note: string | null
  lines: OrderLineView[]
  placedAt: string
}

interface PaymentView {
  id: string
  ref: string
  orderId: string | null
  provider: string
  providerRef: string | null
  method: PaymentMethod
  amount: Money
  fee: Money
  status: PaymentStatus
  createdAt: string
  paidAt: string | null
}

interface Payout {
  id: string
  accountId: string | null
  amount: Money
  status: PayoutStatus
  providerRef: string | null
  receiptPdf: string | null
  failureReason: string | null
  createdAt: string
  completedAt: string | null
}

interface PayoutAccount {
  id: string
  bankCode: string
  accountNumber: string
  accountName: string
  verified: boolean
  isDefault: boolean
  createdAt: string
  /** When a newly added account can first receive a payout; null once usable. */
  readyAt: string | null
}

const BRANCH_ID = 'br_victoria_island_01'

function ngn(minor: number): Money {
  return { amount: minor, currency: 'Naira', currencyCode: 'NGN' }
}

function hoursAgo(h: number): string {
  return new Date(Date.now() - h * 3_600_000).toISOString()
}
function daysAgo(d: number): string {
  return new Date(Date.now() - d * 86_400_000).toISOString()
}

// ── Sales archive (cross-branch, header + total only) ─────────────────────────────────────────────

const TABLE_IDS = ['tbl_01', 'tbl_02', 'tbl_03', 'tbl_04', 'tbl_05', 'tbl_06', null]
const STATES: PaymentState[] = ['paid', 'paid', 'paid', 'paid', 'refunded', 'paid', 'partial']

const ARCHIVE: ArchiveOrderView[] = Array.from({ length: 24 }, (_, i) => {
  const n = 2486 - i
  const totalMinor = 800000 + ((i * 737) % 60) * 100000
  return {
    id: `arch_${n}`,
    ref: `SV-${n}`,
    branchId: BRANCH_ID,
    tableId: TABLE_IDS[i % TABLE_IDS.length] ?? null,
    status: 'served' as OrderStatus,
    paymentState: STATES[i % STATES.length] ?? 'paid',
    total: ngn(totalMinor),
    placedAt: hoursAgo(i * 3 + 1),
  }
})

const PAGE = 8

// ── Sale detail + payments (keyed by archive id) ──────────────────────────────────────────────────

const SALE_LINES: OrderLineView[] = [
  { id: 'fl_1', itemId: 'it_1', itemName: 'Jollof rice & chicken', variationLabel: null, sideLabels: ['Extra plantain'], qty: 2, unitPrice: ngn(350000), lineTotal: ngn(700000), note: null },
  { id: 'fl_2', itemId: 'it_2', itemName: 'Chapman', variationLabel: null, sideLabels: [], qty: 2, unitPrice: ngn(250000), lineTotal: ngn(500000), note: null },
]

function saleFor(id: string): OrderView {
  const row = ARCHIVE.find((a) => a.id === id)
  if (!row) throw mockError({ status: 404, code: 'SV-ORDER-404', message: 'Sale not found.' })
  const subtotal = SALE_LINES.reduce((s, l) => s + Number(l.lineTotal.amount), 0)
  const serviceCharge = Math.round(subtotal * 0.05)
  const taxTotal = Math.round(subtotal * 0.075)
  return {
    id: row.id, ref: row.ref, branchId: row.branchId, tableId: row.tableId, status: row.status,
    paymentState: row.paymentState, paymentMode: 'card',
    subtotal: ngn(subtotal), discount: ngn(0), serviceCharge: ngn(serviceCharge), taxTotal: ngn(taxTotal),
    total: row.total,
    taxLines: [{ name: 'VAT', rate: 7.5, amountMinor: taxTotal }],
    note: null, lines: SALE_LINES, placedAt: row.placedAt,
  }
}

const PAYMENTS_BY_ORDER = new Map<string, PaymentView[]>()
function paymentsFor(orderId: string): PaymentView[] {
  if (!PAYMENTS_BY_ORDER.has(orderId)) {
    const row = ARCHIVE.find((a) => a.id === orderId)
    const status: PaymentStatus =
      row?.paymentState === 'refunded' ? 'refunded' : row?.paymentState === 'partial' ? 'partial' : 'successful'
    PAYMENTS_BY_ORDER.set(orderId, [
      {
        id: `pay_${orderId}`, ref: `SV-PAY-${orderId.toUpperCase()}`, orderId,
        provider: 'payshiga', providerRef: 'PSG-REF-001', method: 'card',
        amount: row?.total ?? ngn(0), fee: ngn(Math.round(Number(row?.total.amount ?? 0) * 0.015)),
        status, createdAt: row?.placedAt ?? hoursAgo(1), paidAt: row?.placedAt ?? hoursAgo(1),
      },
    ])
  }
  return PAYMENTS_BY_ORDER.get(orderId) as PaymentView[]
}

// ── Payout balance, accounts, requests ────────────────────────────────────────────────────────────

const BALANCE = { available: ngn(12_480_000) } // ₦124,800.00

// Sprint 015 §8a: the restaurant's automatic-payout setting (mutable so the toggle round-trips in mock
// mode). Starts OFF, matching the D-04 "Automatic payouts are off" default.
let AUTO_PAYOUT = { enabled: false, accountId: '', minAmountMinor: 0, time: '06:00' }

const BANKS = [
  { code: '058', name: 'Guaranty Trust Bank' },
  { code: '044', name: 'Access Bank' },
  { code: '057', name: 'Zenith Bank' },
  { code: '033', name: 'United Bank for Africa' },
  { code: '232', name: 'Sterling Bank' },
  { code: '050', name: 'Ecobank' },
]

let accountSeq = 2
let challengeSeq = 0
/** The fixed confirmation code the mock accepts for step 2 of adding a payout account. */
const MOCK_ACCOUNT_OTP = '123456'
interface AddAccountChallenge {
  challengeId: string
  email: string
  accountName: string
  expiresIn: number
}
/** Step-1 accounts parked until their code is confirmed (nothing is "saved" before then). */
const PENDING = new Map<string, { bankCode: string; number: string; makeDefault: boolean }>()
const ACCOUNTS: PayoutAccount[] = [
  { id: 'pa_01', bankCode: '058', accountNumber: '••••4417', accountName: 'Your Restaurant Ltd', verified: true, isDefault: true, createdAt: daysAgo(90), readyAt: null },
  { id: 'pa_02', bankCode: '044', accountNumber: '••••0921', accountName: 'Your Restaurant Ltd', verified: true, isDefault: false, createdAt: daysAgo(40), readyAt: null },
  { id: 'pa_03', bankCode: '057', accountNumber: '••••2276', accountName: 'Your Restaurant Ltd', verified: true, isDefault: false, createdAt: hoursAgo(20), readyAt: new Date(Date.now() + 4 * 3_600_000).toISOString() },
]

/** The payout PIN (mock): status only; a change needs the current PIN once one is set. */
let PIN: { value: string; changedAt: string } | null = { value: '4821', changedAt: daysAgo(80) }

/** Mock of the server's PIN-reference infrastructure (C-08 T0): PIN → one-time ref bound to a purpose;
 * protected routes need `X-Pin-Ref` when a PIN is set; refs are single-use; 5 wrong tries lock out. */
const PIN_REFS = new Map<string, string>() // ref → purpose
let pinFails = 0
function requirePinRef(ctx: MockContext, purpose: string): void {
  if (!PIN) return
  const ref = ctx.headers['X-Pin-Ref']
  if (!ref) throw mockError({ status: 422, code: 'SV-PIN-ERR-0001', message: 'Enter your payout PIN to continue.' })
  if (PIN_REFS.get(ref) !== purpose) {
    throw mockError({ status: 403, code: 'SV-PIN-ERR-0002', message: 'Your PIN check expired. Enter your PIN again.' })
  }
  PIN_REFS.delete(ref) // single-use
}

let payoutSeq = 3
const PAYOUTS: Payout[] = [
  { id: 'po_01', accountId: 'pa_01', amount: ngn(5_000_000), status: 'completed', providerRef: 'PSG-PO-9001', receiptPdf: null, failureReason: null, createdAt: daysAgo(7), completedAt: daysAgo(7) },
  { id: 'po_02', accountId: 'pa_01', amount: ngn(3_200_000), status: 'processing', providerRef: 'PSG-PO-9002', receiptPdf: null, failureReason: null, createdAt: daysAgo(2), completedAt: null },
  { id: 'po_03', accountId: 'pa_02', amount: ngn(1_500_000), status: 'requested', providerRef: null, receiptPdf: null, failureReason: null, createdAt: hoursAgo(5), completedAt: null },
]

function payoutOr404(id: string): Payout {
  const p = PAYOUTS.find((x) => x.id === id)
  if (!p) throw mockError({ status: 404, code: 'SV-PAYOUT-404', message: 'Payout not found.' })
  return p
}

// ── Handlers ──────────────────────────────────────────────────────────────────────────────────────

registerMocks([
  {
    method: 'GET',
    pattern: '/owner/orders',
    handler: ({ path }: MockContext) => {
      const cursor = new URL(`http://x${path}`).searchParams.get('cursor')
      const start = cursor ? Number(cursor) : 0
      const slice = ARCHIVE.slice(start, start + PAGE)
      const next = start + PAGE < ARCHIVE.length ? String(start + PAGE) : ''
      return { orders: slice.map((o) => ({ ...o })), nextCursor: next }
    },
  },
  {
    method: 'GET',
    pattern: '/staff/orders/:id',
    handler: ({ params }: MockContext): OrderView => saleFor(params.id ?? ''),
  },
  {
    method: 'GET',
    pattern: '/staff/orders/:id/payments',
    handler: ({ params }: MockContext): PaymentView[] => paymentsFor(params.id ?? '').map((p) => ({ ...p })),
  },
  {
    method: 'POST',
    pattern: '/staff/payments/refund',
    handler: ({ body }: MockContext): PaymentView => {
      const paymentId = (body as { paymentId?: string } | null)?.paymentId ?? ''
      for (const [orderId, list] of PAYMENTS_BY_ORDER) {
        const pay = list.find((p) => p.id === paymentId)
        if (pay) {
          pay.status = 'refunded'
          const row = ARCHIVE.find((a) => a.id === orderId)
          if (row) row.paymentState = 'refunded'
          return { ...pay }
        }
      }
      throw mockError({ status: 404, code: 'SV-PAYMENT-404', message: 'Payment not found.' })
    },
  },
  {
    method: 'GET',
    pattern: '/owner/payout-balance',
    handler: () => BALANCE,
  },
  {
    // Sprint 015: owner wallets — available (withdrawable) + pending ("In settlement", card money
    // still clearing). Mirrors the backend OwnerWalletsView; pending is a real card-clearing figure.
    method: 'GET',
    pattern: '/owner/wallets',
    handler: () => ({
      available: BALANCE.available,
      pending: ngn(3_124_000), // ₦31,240.00 in settlement
      wallets: [
        { id: 'ow-avail', accountNo: '1000000427', ownerType: 'business', ownerId: 'biz_mock', kind: 'available', type: 'settlement', balance: BALANCE.available, status: 'active', band: '1', createdAt: '2026-12-10T00:00:00Z' },
        { id: 'ow-pend', accountNo: '2000000423', ownerType: 'business', ownerId: 'biz_mock', kind: 'pending', type: 'settlement', balance: ngn(3_124_000), status: 'active', band: '2', createdAt: '2026-12-10T00:00:00Z' },
      ],
    }),
  },
  {
    // Sprint 015 §8a: owner automatic-payout setting. GET reads it; PUT toggles/configures it. Mutable
    // module state so the toggle round-trips in mock mode (mirrors scheme.auto_payout on the backend).
    method: 'GET',
    pattern: '/owner/auto-payout',
    handler: () => ({ ...AUTO_PAYOUT }),
  },
  {
    method: 'PUT',
    pattern: '/owner/auto-payout',
    handler: ({ body }: MockContext) => {
      const b = (body ?? {}) as { enabled?: boolean; accountId?: string; minAmountMinor?: number; time?: string }
      AUTO_PAYOUT = {
        enabled: Boolean(b.enabled),
        accountId: b.enabled ? (b.accountId ?? AUTO_PAYOUT.accountId) : '',
        minAmountMinor: b.minAmountMinor ?? AUTO_PAYOUT.minAmountMinor,
        time: b.time && b.time !== '' ? b.time : AUTO_PAYOUT.time,
      }
      return { ...AUTO_PAYOUT }
    },
  },
  {
    method: 'GET',
    pattern: '/owner/payouts',
    handler: (): Payout[] => PAYOUTS.map((p) => ({ ...p })),
  },
  {
    method: 'POST',
    pattern: '/owner/payouts',
    handler: (ctx: MockContext): Payout => {
      requirePinRef(ctx, 'payout.request')
      const b = ctx.body as { accountId?: string; amountMinor?: number } | null
      payoutSeq += 1
      const payout: Payout = {
        id: `po_0${payoutSeq}`, accountId: b?.accountId ?? null, amount: ngn(Number(b?.amountMinor ?? 0)),
        status: 'requested', providerRef: null, receiptPdf: null, failureReason: null,
        createdAt: new Date().toISOString(), completedAt: null,
      }
      PAYOUTS.unshift(payout)
      return { ...payout }
    },
  },
  {
    method: 'POST',
    pattern: '/owner/payouts/:id/approve',
    handler: (ctx: MockContext): Payout => {
      requirePinRef(ctx, 'payout.approve')
      const p = payoutOr404(ctx.params.id ?? '')
      p.status = 'processing'
      return { ...p }
    },
  },
  {
    method: 'POST',
    pattern: '/owner/payouts/:id/reject',
    handler: ({ params }: MockContext): Payout => {
      const p = payoutOr404(params.id ?? '')
      p.status = 'rejected'
      return { ...p }
    },
  },
  {
    method: 'GET',
    pattern: '/owner/payout-accounts',
    handler: (): PayoutAccount[] => ACCOUNTS.map((a) => ({ ...a })),
  },
  {
    // Step 1 — mirrors the backend: validate, reject duplicates, re-resolve, park the account + "email" a code.
    method: 'POST',
    pattern: '/owner/payout-accounts',
    handler: ({ body }: MockContext): AddAccountChallenge => {
      const b = body as { bankCode?: string; accountNumber?: string; makeDefault?: boolean } | null
      const bankCode = b?.bankCode ?? ''
      const number = b?.accountNumber ?? ''
      if (!bankCode || !/^\d{10}$/.test(number)) {
        throw mockError({ status: 422, code: 'SV-PO-ERR-0001', message: 'Some fields need attention.' })
      }
      const last4 = number.slice(-4)
      if (ACCOUNTS.some((a) => a.bankCode === bankCode && a.accountNumber.endsWith(last4))) {
        throw mockError({ status: 409, code: 'SV-PO-ERR-0024', message: 'That payout account has already been added.' })
      }
      if (number.endsWith('0')) {
        throw mockError({ status: 409, code: 'SV-PO-ERR-0023', message: "We couldn't verify that account. Check the bank and number." })
      }
      challengeSeq += 1
      const challengeId = `ch_${challengeSeq}`
      PENDING.set(challengeId, { bankCode, number, makeDefault: !!b?.makeDefault })
      return { challengeId, email: 'o***@servd.test', accountName: 'Your Restaurant Ltd', expiresIn: 600 }
    },
  },
  {
    method: 'GET',
    pattern: '/owner/payout-pin',
    handler: (): { isSet: boolean; changedAt: string | null } => ({ isSet: PIN !== null, changedAt: PIN?.changedAt ?? null }),
  },
  {
    method: 'PUT',
    pattern: '/owner/payout-pin',
    handler: (ctx: MockContext): { isSet: boolean; changedAt: string } => {
      const b = ctx.body as { newPin?: string } | null
      if (!/^\d{4}$/.test(b?.newPin ?? '')) {
        throw mockError({ status: 422, code: 'SV-PO-ERR-0003', message: 'The PIN must be exactly 4 digits.' })
      }
      requirePinRef(ctx, 'payout.pin-change') // first-time set (no PIN yet) passes through
      PIN = { value: b?.newPin ?? '', changedAt: new Date().toISOString() }
      return { isSet: true, changedAt: PIN.changedAt }
    },
  },
  {
    method: 'POST',
    pattern: '/owner/payout-pin/verify',
    handler: ({ body }: MockContext): { pinRef: string; expiresInSeconds: number } => {
      const b = body as { pin?: string; purpose?: string } | null
      if (!PIN) throw mockError({ status: 409, code: 'SV-PIN-ERR-0004', message: 'Set a payout PIN first.' })
      if (pinFails >= 5) throw mockError({ status: 429, code: 'SV-PIN-ERR-0003', message: 'Too many wrong PIN attempts. Try again later.' })
      if (b?.pin !== PIN.value) {
        pinFails += 1
        if (pinFails >= 5) throw mockError({ status: 429, code: 'SV-PIN-ERR-0003', message: 'Too many wrong PIN attempts. Try again later.' })
        throw mockError({ status: 409, code: 'SV-PO-ERR-0031', message: 'That PIN is incorrect.' })
      }
      pinFails = 0
      const ref = `mockref-${Math.random().toString(36).slice(2)}`
      PIN_REFS.set(ref, b?.purpose ?? '')
      return { pinRef: ref, expiresInSeconds: 180 }
    },
  },
  {
    // Step 2 — the right code (123456) saves; a wrong one rejects and saves nothing.
    method: 'POST',
    pattern: '/owner/payout-accounts/confirm',
    handler: ({ body }: MockContext): PayoutAccount => {
      const b = body as { challengeId?: string; code?: string } | null
      const pending = PENDING.get(b?.challengeId ?? '')
      if (!pending) {
        throw mockError({ status: 409, code: 'SV-PO-ERR-0025', message: 'This confirmation has expired. Start adding the account again.' })
      }
      if (b?.code !== MOCK_ACCOUNT_OTP) {
        throw mockError({ status: 422, code: 'SV-PO-ERR-0026', message: "That code isn't right. Check it and try again." })
      }
      PENDING.delete(b.challengeId ?? '')
      accountSeq += 1
      const account: PayoutAccount = {
        id: `pa_0${accountSeq}`, bankCode: pending.bankCode, accountNumber: `••••${pending.number.slice(-4)}`,
        accountName: 'Your Restaurant Ltd', verified: true, isDefault: pending.makeDefault,
        createdAt: new Date().toISOString(),
        readyAt: new Date(Date.now() + 24 * 3_600_000).toISOString(),
      }
      if (account.isDefault) ACCOUNTS.forEach((a) => (a.isDefault = false))
      ACCOUNTS.push(account)
      return { ...account }
    },
  },
  {
    method: 'POST',
    pattern: '/owner/payout-accounts/resend',
    handler: ({ body }: MockContext): AddAccountChallenge => {
      const id = (body as { challengeId?: string } | null)?.challengeId ?? ''
      if (!PENDING.has(id)) {
        throw mockError({ status: 409, code: 'SV-PO-ERR-0025', message: 'This confirmation has expired. Start adding the account again.' })
      }
      return { challengeId: id, email: 'o***@servd.test', accountName: 'Your Restaurant Ltd', expiresIn: 600 }
    },
  },
  {
    method: 'PATCH',
    pattern: '/owner/payout-accounts/:id/default',
    handler: (ctx: MockContext): PayoutAccount => {
      requirePinRef(ctx, 'payout.default-account')
      const id = ctx.params.id ?? ''
      const target = ACCOUNTS.find((a) => a.id === id)
      if (!target) throw mockError({ status: 404, code: 'SV-ACCOUNT-404', message: 'Account not found.' })
      ACCOUNTS.forEach((a) => (a.isDefault = a.id === id))
      return { ...target }
    },
  },
  {
    method: 'GET',
    pattern: '/ref/banks',
    handler: () => BANKS.map((b) => ({ ...b })),
  },
  {
    method: 'POST',
    pattern: '/owner/resolve-account',
    handler: ({ body }: MockContext) => {
      const num = (body as { accountNumber?: string } | null)?.accountNumber ?? ''
      // A valid 10-digit number resolves; anything ending in 0 is treated as not found (to exercise
      // the error path).
      if (num.length === 10 && !num.endsWith('0')) {
        return { accountName: 'Your Restaurant Ltd', resolved: true }
      }
      return { accountName: '', resolved: false }
    },
  },
])

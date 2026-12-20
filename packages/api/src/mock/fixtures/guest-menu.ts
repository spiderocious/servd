/**
 * Mock fixtures for the GUEST (customer) storefront. All guest endpoints are unauthenticated and
 * keyed by the table token in the URL (any token resolves to the demo branch's menu in mock mode):
 *
 *   GET  /menu/:tableToken          → GuestMenuView   (business + categories + nested items)
 *   POST /orders/:tableToken        → OrderView       (place order; freezes totals + a ref)
 *   GET  /orders/ref/:ref/track     → OrderTrackView  (polled; auto-advances incoming→preparing→ready)
 *   POST /orders/:tableToken/pay    → PaymentView     (pending charge; hostedUrl = mock.pay placeholder)
 *   POST /calls/:tableToken         → CallGuestView   (request a waiter)
 *   GET  /calls/track/:id           → CallGuestView   (polled; auto-advances open→accepted→done)
 *   POST /calls/track/:id/cancel    → { ok }
 *   GET  /ref/call-reasons          → CallReasonView[]
 *   POST /t/:token/scan             → { ok }          (QR scan beacon, best-effort)
 *   POST /webhooks/mock             → { ok }          (mock provider webhook → flips payment/order paid)
 *
 * Prices are in minor units (kobo). Item/variation/side shapes match the GuestMenuView wire. The
 * order a guest places gets a fresh ref and is remembered so the tracker can advance it over time.
 */
import type { Money } from '@servd/core'
import { registerMocks, mockError, type MockContext } from '../mock-registry'

function ngn(minor: number): Money {
  return { amount: minor, currency: 'Naira', currencyCode: 'NGN' }
}

interface GuestVariation {
  id: string
  label: string
  price: Money | null
  soldOut: boolean
}
interface GuestSide {
  id: string
  label: string
  price: Money
  soldOut: boolean
}
interface GuestItem {
  id: string
  name: string
  tag: string | null
  description: string | null
  photoUrl: string | null
  prepMinutes: number | null
  popular: boolean
  soldOut: boolean
  basePrice: Money | null
  fromPrice: Money | null
  variations: GuestVariation[] | null
  sides: GuestSide[] | null
}
interface GuestCategory {
  id: string
  name: string
  items: GuestItem[]
}

// ── Helpers ────────────────────────────────────────────────────────────────────────────────────
function item(
  id: string,
  name: string,
  opts: Partial<GuestItem> & { base?: number; from?: number } = {},
): GuestItem {
  return {
    id,
    name,
    tag: opts.tag ?? null,
    description: opts.description ?? null,
    photoUrl: null,
    prepMinutes: opts.prepMinutes ?? 15,
    popular: opts.popular ?? false,
    soldOut: opts.soldOut ?? false,
    basePrice: opts.base !== undefined ? ngn(opts.base) : null,
    fromPrice: opts.from !== undefined ? ngn(opts.from) : null,
    variations: opts.variations ?? null,
    sides: opts.sides ?? null,
  }
}

const SIDES: GuestSide[] = [
  { id: 'side_plantain', label: 'Extra plantain', price: ngn(80000), soldOut: false },
  { id: 'side_jollof', label: 'Jollof rice', price: ngn(150000), soldOut: false },
  { id: 'side_yaji', label: 'Extra yaji', price: ngn(30000), soldOut: false },
]

// ── Menu seed ─────────────────────────────────────────────────────────────────────────────────
const CATEGORIES: GuestCategory[] = [
  {
    id: 'cat_peppersoups',
    name: 'Peppersoups',
    items: [
      item('gi_catfish', 'Catfish peppersoup', {
        popular: true, prepMinutes: 20, from: 650000,
        description: 'Fresh catfish in a rich, spicy pepper broth.',
        variations: [
          { id: 'var_mild', label: 'Mild', price: ngn(650000), soldOut: false },
          { id: 'var_spicy', label: 'Spicy', price: ngn(650000), soldOut: false },
          { id: 'var_extra', label: 'Extra hot', price: ngn(700000), soldOut: false },
        ],
      }),
      item('gi_goat', 'Goat meat peppersoup', { base: 700000, prepMinutes: 22, soldOut: true }),
      item('gi_chicken', 'Chicken peppersoup', { base: 550000, prepMinutes: 18 }),
    ],
  },
  {
    id: 'cat_rice',
    name: 'Rice & Swallow',
    items: [
      item('gi_jollof', 'Jollof rice & chicken', {
        popular: true, prepMinutes: 20, base: 350000,
        description: 'Smoky party jollof with grilled chicken.',
        sides: SIDES,
      }),
      item('gi_fried', 'Fried rice & turkey', { base: 520000, prepMinutes: 20, sides: SIDES }),
      item('gi_pounded', 'Pounded yam & egusi', { base: 400000, prepMinutes: 16 }),
      item('gi_amala', 'Amala & ewedu', { base: 380000, prepMinutes: 16, soldOut: true }),
    ],
  },
  {
    id: 'cat_grills',
    name: 'Grills',
    items: [
      item('gi_suya', 'Beef suya', {
        popular: true, prepMinutes: 15, base: 450000,
        description: 'Spicy grilled beef skewers with yaji.',
        sides: [SIDES[2]!],
      }),
      item('gi_tilapia', 'Grilled tilapia', { base: 480000, prepMinutes: 22, sides: [SIDES[1]!] }),
    ],
  },
  {
    id: 'cat_drinks',
    name: 'Drinks',
    items: [
      item('gi_chapman', 'Chapman', { base: 250000, prepMinutes: 5, popular: true }),
      item('gi_zobo', 'Zobo', { base: 150000, prepMinutes: 5 }),
      item('gi_radler', 'Star Radler', { base: 180000, prepMinutes: 2 }),
    ],
  },
]

const MENU = {
  business: { id: 'biz_demo', name: 'The Peppersoup Villa' },
  menuGroup: { id: 'grp_dinner', name: 'Dinner', color: null },
  categories: CATEGORIES,
  currency: 'NGN',
}

/**
 * The demo storefront menu, exported so the guest app's `/demo` route can render the storefront UI with
 * real-shaped data WITHOUT a backend and regardless of `USE_MOCK` (the deployed guest build points at
 * the real backend, where a "demo" code wouldn't resolve). Deep-cloned on read so a consumer can't
 * mutate the shared fixture. Shape matches the guest `GuestMenuView`. */
export function demoGuestMenu(): typeof MENU {
  return JSON.parse(JSON.stringify(MENU)) as typeof MENU
}

const CALL_REASONS = [
  { id: 'rsn_order', label: 'Order more', sortOrder: 0, isSystem: true },
  { id: 'rsn_question', label: 'Ask a question', sortOrder: 1, isSystem: true },
  { id: 'rsn_bill', label: 'Bring the bill', sortOrder: 2, isSystem: true },
  { id: 'rsn_water', label: 'More water', sortOrder: 3, isSystem: true },
  { id: 'rsn_other', label: 'Something else', sortOrder: 4, isSystem: true },
]

// ── Placed orders (so the tracker can advance them) ──────────────────────────────────────────────
interface PlacedOrder {
  ref: string
  placedAt: number
  lines: { id: string; itemName: string; variationLabel: string | null; sideLabels: string[]; qty: number; unitPrice: Money; lineTotal: Money; note: string | null }[]
  subtotalMinor: number
  taxMinor: number
  totalMinor: number
  paid: boolean
}
const ORDERS = new Map<string, PlacedOrder>()
let orderSeq = 2500

const ALL_ITEMS = CATEGORIES.flatMap((c) => c.items)
function itemName(id: string): string {
  return ALL_ITEMS.find((i) => i.id === id)?.name ?? 'Item'
}
function variationLabel(itemId: string, variationId?: string): string | null {
  if (!variationId) return null
  const it = ALL_ITEMS.find((i) => i.id === itemId)
  return it?.variations?.find((v) => v.id === variationId)?.label ?? null
}
function sideLabels(itemId: string, sideIds: string[]): string[] {
  const it = ALL_ITEMS.find((i) => i.id === itemId)
  return (it?.sides ?? []).filter((s) => sideIds.includes(s.id)).map((s) => s.label)
}
function unitMinor(itemId: string, variationId?: string, sideIds: string[] = []): number {
  const it = ALL_ITEMS.find((i) => i.id === itemId)
  if (!it) return 0
  const base = it.basePrice ? Number(it.basePrice.amount) : 0
  const v = it.variations?.find((x) => x.id === variationId)
  const vPrice = v?.price ? Number(v.price.amount) : 0
  const sides = (it.sides ?? []).filter((s) => sideIds.includes(s.id))
  const sidesTotal = sides.reduce((sum, s) => sum + Number(s.price.amount), 0)
  return (it.basePrice ? base : vPrice) + sidesTotal
}

/** Order status derived from how long ago it was placed (incoming → preparing @30s → ready @90s). */
function trackStatus(o: PlacedOrder): string {
  const ageSec = (Date.now() - o.placedAt) / 1000
  if (ageSec > 90) return 'ready'
  if (ageSec > 30) return 'preparing'
  return 'incoming'
}

// ── Guest calls (so the call tracker can advance them) ──────────────────────────────────────────
interface GuestCall {
  id: string
  createdAt: number
  cancelled: boolean
}
const CALLS = new Map<string, GuestCall>()
let callSeq = 100

function callStatus(c: GuestCall): { status: string; takingLonger: boolean } {
  if (c.cancelled) return { status: 'cancelled', takingLonger: false }
  const ageSec = (Date.now() - c.createdAt) / 1000
  if (ageSec > 60) return { status: 'done', takingLonger: false }
  if (ageSec > 12) return { status: 'accepted', takingLonger: false }
  return { status: 'open', takingLonger: ageSec > 8 }
}

// ── Handlers ───────────────────────────────────────────────────────────────────────────────────
registerMocks([
  { method: 'GET', pattern: '/ref/call-reasons', handler: () => CALL_REASONS.map((r) => ({ ...r })) },

  { method: 'GET', pattern: '/menu/:tableToken', handler: () => JSON.parse(JSON.stringify(MENU)) },

  {
    method: 'POST',
    pattern: '/orders/:tableToken',
    handler: ({ body }: MockContext) => {
      const req = (body ?? {}) as { lines?: { itemId: string; variationId?: string; sideIds?: string[]; qty: number; note?: string }[]; note?: string }
      const reqLines = req.lines ?? []
      if (reqLines.length === 0) {
        throw mockError({ status: 400, code: 'SV-ORDER-EMPTY', message: 'Your basket is empty.', severity: 'business-rule' })
      }
      let lineSeq = 0
      const lines = reqLines.map((l) => {
        lineSeq += 1
        const unit = unitMinor(l.itemId, l.variationId, l.sideIds ?? [])
        return {
          id: `gol_${lineSeq}`,
          itemId: l.itemId,
          itemName: itemName(l.itemId),
          variationLabel: variationLabel(l.itemId, l.variationId),
          sideLabels: sideLabels(l.itemId, l.sideIds ?? []),
          qty: l.qty,
          unitPrice: ngn(unit),
          lineTotal: ngn(unit * l.qty),
          note: l.note ?? null,
        }
      })
      const subtotal = lines.reduce((s, l) => s + Number(l.lineTotal.amount), 0)
      const tax = Math.round(subtotal * 0.075)
      const service = Math.round(subtotal * 0.05)
      const total = subtotal + tax + service
      orderSeq += 1
      const ref = `SV-${orderSeq}`
      const placedAt = Date.now()
      ORDERS.set(ref, { ref, placedAt, lines, subtotalMinor: subtotal, taxMinor: tax, totalMinor: total, paid: false })
      return {
        id: `gord_${orderSeq}`, ref, branchId: 'br_victoria_island_01', tableId: 'tbl_demo', sessionId: 'sess_demo',
        status: 'incoming', paymentState: 'unpaid', paymentMode: 'pay_at_table',
        subtotal: ngn(subtotal), discount: ngn(0), serviceCharge: ngn(service), taxTotal: ngn(tax), total: ngn(total),
        prepTargetMinutes: 20, note: req.note ?? null, lines,
        placedAt: new Date(placedAt).toISOString(), startedAt: null, readyAt: null, servedAt: null, voidedAt: null,
      }
    },
  },

  {
    method: 'GET',
    pattern: '/orders/ref/:ref/track',
    handler: ({ params }: MockContext) => {
      const o = ORDERS.get(params.ref ?? '')
      if (!o) throw mockError({ status: 404, code: 'SV-ORDER-404', message: 'Order not found.' })
      const status = trackStatus(o)
      return {
        ref: o.ref, status,
        subtotal: ngn(o.subtotalMinor), taxTotal: ngn(o.taxMinor), total: ngn(o.totalMinor),
        prepTargetMinutes: 20, lines: o.lines,
        placedAt: new Date(o.placedAt).toISOString(),
        readyAt: status === 'ready' || status === 'served' ? new Date().toISOString() : null,
      }
    },
  },

  {
    method: 'POST',
    pattern: '/orders/:tableToken/pay',
    handler: ({ body }: MockContext) => {
      const ref = (body as { ref?: string } | null)?.ref ?? ''
      const o = ORDERS.get(ref)
      if (!o) throw mockError({ status: 404, code: 'SV-ORDER-404', message: 'Order not found.' })
      return {
        id: `pay_${ref}`, ref: `PAY-${ref}`, orderId: `gord_${ref}`, provider: 'mock', method: 'card',
        status: 'pending', amount: ngn(o.totalMinor), fee: ngn(0),
        hostedUrl: `https://mock.pay/${ref}`, createdAt: new Date().toISOString(), paidAt: null,
      }
    },
  },

  {
    method: 'POST',
    pattern: '/calls/:tableToken',
    handler: () => {
      callSeq += 1
      const id = `gcall_${callSeq}`
      CALLS.set(id, { id, createdAt: Date.now(), cancelled: false })
      return { id, status: 'open', estimateSeconds: 120, takingLonger: false, createdAt: new Date().toISOString() }
    },
  },
  {
    method: 'GET',
    pattern: '/calls/track/:id',
    handler: ({ params }: MockContext) => {
      const c = CALLS.get(params.id ?? '')
      if (!c) throw mockError({ status: 404, code: 'SV-CALL-404', message: 'Call not found.' })
      const { status, takingLonger } = callStatus(c)
      return { id: c.id, status, estimateSeconds: 120, takingLonger, createdAt: new Date(c.createdAt).toISOString() }
    },
  },
  {
    method: 'POST',
    pattern: '/calls/track/:id/cancel',
    handler: ({ params }: MockContext): { ok: true } => {
      const c = CALLS.get(params.id ?? '')
      if (c) c.cancelled = true
      return { ok: true }
    },
  },

  { method: 'POST', pattern: '/t/:token/scan', handler: (): { ok: true } => ({ ok: true }) },
  {
    method: 'POST',
    pattern: '/webhooks/mock',
    handler: ({ body }: MockContext): { ok: true } => {
      // The mock-checkout harness posts { kind, reference, amountMinor, currency } (reference = the
      // payment ref `PAY-SV-xxxx`); flip the underlying order paid on a success webhook.
      const input = (body ?? {}) as { kind?: string; reference?: string }
      if (input.kind === 'charge.success' && input.reference) {
        const bare = input.reference.replace(/^PAY-/, '')
        const o = ORDERS.get(bare)
        if (o) o.paid = true
      }
      return { ok: true }
    },
  },
])

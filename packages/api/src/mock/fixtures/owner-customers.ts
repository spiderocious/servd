/**
 * Mock fixtures for the owner **Customers** section (sprint 019 F3): the phone-grouped list, the
 * 4-tab customer detail, and delete.
 *
 * Endpoints (relative to `/api/v1`, see `EP.*`):
 *   GET    /owner/customers                   (EP.OWNER_CUSTOMERS)        → CustomerList
 *   GET    /owner/customers/:phone            (EP.OWNER_CUSTOMER)         → CustomerHeader
 *   GET    /owner/customers/:phone/orders     (EP.OWNER_CUSTOMER_ORDERS)  → CustomerOrders
 *   GET    /owner/customers/:phone/usual      (EP.OWNER_CUSTOMER_USUAL)   → CustomerUsual
 *   GET    /owner/customers/:phone/notes      (EP.OWNER_CUSTOMER_NOTES)   → NoteRow[]
 *   DELETE /owner/customers/:phone            (EP.OWNER_CUSTOMER)         → null
 *
 * Money is the wire shape { amount, currencyCode } (NGN). Data mirrors the Figma sample
 * (Chidi Obi et al., frames 6242:40391 / 6329:*).
 */

import { mockError, registerMocks } from '../mock-registry'
import type { MockContext } from '../mock-registry'

interface Money {
  amount: number
  currencyCode: string
}
const ngn = (amount: number): Money => ({ amount, currencyCode: 'NGN' })

interface CustomerRow {
  phone: string
  name: string
  visits: number
  totalSpent: Money
  status: 'new' | 'returning'
  firstVisit: string
  lastOrder: string
}

const CUSTOMERS: CustomerRow[] = [
  { phone: '08000000001', name: 'Chidi Obi', visits: 12, totalSpent: ngn(16800000), status: 'returning', firstVisit: '2026-10-02T12:00:00Z', lastOrder: '2026-12-31T18:46:00Z' },
  { phone: '08000000002', name: 'Amaka Bello', visits: 1, totalSpent: ngn(1200000), status: 'new', firstVisit: '2026-12-31T10:00:00Z', lastOrder: '2026-12-31T10:00:00Z' },
  { phone: '08000000003', name: 'Tunde Sanni', visits: 1, totalSpent: ngn(850000), status: 'new', firstVisit: '2026-12-30T13:00:00Z', lastOrder: '2026-12-30T13:00:00Z' },
  { phone: '08000000004', name: 'Ngozi Eze', visits: 6, totalSpent: ngn(7420000), status: 'returning', firstVisit: '2026-11-20T18:00:00Z', lastOrder: '2026-12-30T19:00:00Z' },
  { phone: '08000000005', name: 'Femi Lawal', visits: 1, totalSpent: ngn(1900000), status: 'new', firstVisit: '2026-12-27T20:00:00Z', lastOrder: '2026-12-27T20:00:00Z' },
  { phone: '08000000006', name: 'Halima Yusuf', visits: 9, totalSpent: ngn(13150000), status: 'returning', firstVisit: '2026-10-15T19:00:00Z', lastOrder: '2026-12-26T19:00:00Z' },
]

function headerFor(phone: string) {
  const c = CUSTOMERS.find((x) => x.phone === phone)
  if (!c) return null
  const avg = Math.round(c.totalSpent.amount / Math.max(1, c.visits))
  return {
    phone: c.phone,
    name: c.name,
    status: c.status,
    firstVisit: c.firstVisit,
    firstVisitTable: 'Table 4',
    visits: c.visits,
    usualCount: USUAL.items.length,
    notesCount: NOTES.length,
    totalSpent: c.totalSpent,
    averageOrder: ngn(avg),
    lastOrder: c.lastOrder,
  }
}

const ORDERS = [
  { id: 'ord_2044', ref: 'ORD-2044', placedAt: '2026-12-31T18:46:00Z', tableLabel: 'Table 4', items: 4, paymentState: 'paid', total: ngn(1400000) },
  { id: 'ord_1987', ref: 'ORD-1987', placedAt: '2026-12-22T20:10:00Z', tableLabel: 'Table 4', items: 3, paymentState: 'paid', total: ngn(1150000) },
  { id: 'ord_1902', ref: 'ORD-1902', placedAt: '2026-12-18T13:25:00Z', tableLabel: 'Table 2', items: 5, paymentState: 'paid', total: ngn(1900000) },
  { id: 'ord_1840', ref: 'ORD-1840', placedAt: '2026-12-12T18:40:00Z', tableLabel: '', items: 2, paymentState: 'paid', total: ngn(850000) },
  { id: 'ord_1766', ref: 'ORD-1766', placedAt: '2026-12-05T19:15:00Z', tableLabel: 'Table 4', items: 4, paymentState: 'paid', total: ngn(1500000) },
  { id: 'ord_1701', ref: 'ORD-1701', placedAt: '2026-11-29T14:05:00Z', tableLabel: 'Table 6', items: 3, paymentState: 'paid', total: ngn(1200000) },
]

const USUAL = {
  items: [
    { dish: 'Suya', timesOrdered: 9, usualChoice: 'Beef · extra yaji', spent: ngn(5400000), lastOrdered: '2026-12-31T18:46:00Z', topPick: true },
    { dish: 'Fried rice', timesOrdered: 7, usualChoice: 'With chicken', spent: ngn(3150000), lastOrdered: '2026-12-22T20:10:00Z', topPick: false },
    { dish: 'Chapman', timesOrdered: 6, usualChoice: 'Large', spent: ngn(2100000), lastOrdered: '2026-12-31T18:46:00Z', topPick: false },
  ],
  summary: { usualTable: 'Table 4', usualTableVisits: 8, takeawayVisits: 1 },
}

const NOTES = [
  { ref: 'ORD-2044', placedAt: '2026-12-31T18:46:00Z', tableLabel: 'Table 4', note: 'Suya well done, please.' },
  { ref: 'ORD-1902', placedAt: '2026-12-18T13:25:00Z', tableLabel: 'Table 2', note: 'Suya well done, please.' },
  { ref: 'ORD-1766', placedAt: '2026-12-05T19:15:00Z', tableLabel: 'Table 4', note: 'Suya well done, please.' },
]

function queryOf(ctx: MockContext): URLSearchParams {
  return new URLSearchParams(ctx.path.split('?')[1] ?? '')
}

registerMocks([
  {
    method: 'GET',
    pattern: '/owner/customers',
    handler: (ctx: MockContext) => {
      const q = queryOf(ctx)
      const search = (q.get('search') ?? '').toLowerCase()
      const page = Number(q.get('page') ?? '1') || 1
      const filtered = search
        ? CUSTOMERS.filter((c) => c.name.toLowerCase().includes(search) || c.phone.includes(search))
        : CUSTOMERS
      return { customers: filtered, total: filtered.length, page, pageSize: 25 }
    },
  },
  {
    method: 'GET',
    pattern: '/owner/customers/:phone',
    handler: (ctx: MockContext) => {
      const h = headerFor(ctx.params.phone ?? '')
      if (!h) throw mockError({ status: 404, code: 'SV-CUST-ERR-0010', message: 'Customer not found' })
      return h
    },
  },
  {
    method: 'GET',
    pattern: '/owner/customers/:phone/orders',
    handler: (ctx: MockContext) => {
      const page = Number(queryOf(ctx).get('page') ?? '1') || 1
      return { orders: ORDERS, total: 12, page, pageSize: 25 }
    },
  },
  { method: 'GET', pattern: '/owner/customers/:phone/usual', handler: () => USUAL },
  { method: 'GET', pattern: '/owner/customers/:phone/notes', handler: () => NOTES },
  { method: 'DELETE', pattern: '/owner/customers/:phone', handler: () => null },
])

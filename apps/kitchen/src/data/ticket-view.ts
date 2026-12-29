import type { TicketItem } from '@servd/ui'
import type { OrderLineView, OrderView, StaffTableView, TicketLineView, TicketView } from './types'

/** Compose a line's variation + sides + free-text note into the single sub-line the ticket shows,
 * e.g. "Large · extra yaji · No onions". Figma 2107:394 renders the variation/sides under the name. */
function lineSubLabel(parts: {
  variationLabel: string | null
  sideLabels: string[]
  note: string | null
}): string | null {
  const bits = [parts.variationLabel, ...parts.sideLabels, parts.note].filter(
    (b): b is string => !!b && b.trim().length > 0,
  )
  return bits.length > 0 ? bits.join(' · ') : null
}

/** Map a ticket line (preferred — carries done state) to the `KitchenTicket` item shape. */
export function ticketLineToItem(l: TicketLineView, doneLabel: string | null): TicketItem {
  return {
    quantity: l.qty,
    name: l.itemName,
    note: lineSubLabel(l),
    done: l.done,
    doneLabel,
  }
}

/** Map a raw order line (fallback when no ticket exists yet) to the `KitchenTicket` item shape. */
export function orderLineToItem(l: OrderLineView): TicketItem {
  return { quantity: l.qty, name: l.itemName, note: lineSubLabel(l) }
}

/**
 * Full seat label for the ticket header, rendered verbatim (e.g. "Table 14", "Bar 1", "VIP 1").
 * Counter/pickup orders (no table) get an honest fallback. The kitchen board shows mixed seat types,
 * so the ticket no longer assumes a "Table " prefix.
 */
export function tableHeaderLabel(tableId: string | null, tables: StaffTableView[]): string {
  if (!tableId) return 'Counter'
  return tables.find((t) => t.id === tableId)?.label ?? '—'
}

/** Ticket header: the seat label, plus the guest's name when they gave one ("Table 14 · Ada"). */
export function ticketHeader(tableLabel: string, guestName: string | null): string {
  return guestName ? `${tableLabel} · ${guestName}` : tableLabel
}

function minsBetween(a: string, bMs: number) {
  return Math.max(0, Math.floor((bMs - new Date(a).getTime()) / 60_000))
}

/** Elapsed time as a ticket timer: `m:ss` under an hour, `1h 05m` under a day, `3d 4h` beyond — so a
 * week-old ticket reads "7d 2h", not "10318:00" (N-08). */
export function elapsedLabel(fromIso: string, nowMs: number): string {
  const total = Math.max(0, Math.floor((nowMs - new Date(fromIso).getTime()) / 1000))
  const m = Math.floor(total / 60)
  if (m < 60) return `${m}:${String(total % 60).padStart(2, '0')}`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ${String(m % 60).padStart(2, '0')}m`
  return `${Math.floor(h / 24)}d ${h % 24}h`
}

export function timerLabel(order: OrderView, now: number): string {
  if (order.status === 'ready') return `Ready ${elapsedLabel(order.readyAt ?? order.placedAt, now)}`
  return elapsedLabel(order.startedAt ?? order.placedAt, now)
}

export function isLate(order: OrderView, now: number): boolean {
  if (order.status !== 'preparing' || !order.startedAt) return false
  return minsBetween(order.startedAt, now) > order.prepTargetMinutes
}

export function doneAgoLabel(doneAt: string | null, now: number): string | null {
  if (!doneAt) return null
  const mins = minsBetween(doneAt, now)
  return mins < 1 ? 'just now' : `${mins}m ago`
}

export function columnFor(order: OrderView): 'new' | 'preparing' | 'ready' | null {
  if (order.status === 'incoming') return 'new'
  if (order.status === 'preparing') return 'preparing'
  if (order.status === 'ready') return 'ready'
  return null
}

export function ticketForOrder(tickets: TicketView[], orderId: string): TicketView | undefined {
  return tickets.find((t) => t.orderId === orderId)
}

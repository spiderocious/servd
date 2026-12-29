import { formatMoney } from '@servd/core'
import type { OrderItem } from '@servd/ui'
import type { CallView, OrderLineView, OrderView, TableLabel } from '../../data/types'

/** Minutes between an ISO timestamp and `nowMs`, floored at 0. */
export function minsAgo(iso: string, nowMs: number): number {
  return Math.max(0, Math.floor((nowMs - new Date(iso).getTime()) / 60_000))
}

/** Seconds between an ISO timestamp and `nowMs`, floored at 0. */
export function secsSince(iso: string, nowMs: number): number {
  return Math.max(0, Math.floor((nowMs - new Date(iso).getTime()) / 1000))
}

/** `m:ss` clock from seconds. */
export function clock(sec: number): string {
  const m = Math.floor(sec / 60)
  return `${m}:${String(Math.max(0, sec) % 60).padStart(2, '0')}`
}

/** Compose an order line's variation + sides into one sub-label, e.g. "Large · extra plantain". */
export function lineOptions(line: OrderLineView): string | undefined {
  const parts = [line.variationLabel, ...line.sideLabels].filter(Boolean) as string[]
  return parts.length ? parts.join(' · ') : undefined
}

/** Map an order line to the frozen `OrderCard`'s `OrderItem`. */
export function lineToItem(line: OrderLineView): OrderItem {
  return {
    quantity: line.qty,
    name: line.itemName,
    options: lineOptions(line),
    note: line.note ?? undefined,
  }
}

/** Resolve a real table label from the branch's table list, falling back to a short id. */
export function tableLabelFor(tableId: string | null, labels: TableLabel[]): string {
  if (!tableId) return 'No table'
  return labels.find((t) => t.id === tableId)?.label ?? `Table ${tableId.slice(0, 4)}`
}

/** Just the trailing number/short-id of a table, for the compact table tile. */
export function tableNumberFor(tableId: string | null, labels: TableLabel[]): string {
  if (!tableId) return '—'
  const label = labels.find((t) => t.id === tableId)?.label
  if (label) {
    const m = label.match(/(\d+)\s*$/)
    if (m) return m[1]!
    return label
  }
  return tableId.slice(0, 4)
}

/** A short tag for the compact table tile: "Table 8" → "T8", "VIP 1" → "V1", "Bar" → "BA" (mirrors the
 * owner app's `tableTag`, so the same table reads the same everywhere). */
export function tableTagFor(tableId: string | null, labels: TableLabel[]): string {
  if (!tableId) return '—'
  const label = labels.find((t) => t.id === tableId)?.label?.trim()
  if (!label) return tableId.slice(0, 4)
  const num = /(\d+)\s*$/.exec(label)
  const first = label[0]
  if (num && first) return `${first.toUpperCase()}${num[1]}`
  const words = label.split(/\s+/).filter(Boolean)
  if (words.length > 1) return words.slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('')
  return label.slice(0, 2).toUpperCase()
}

/** One-line summary of an order's lines ("Jollof ×2 · Chapman ×2"). */
export function lineSummary(order: OrderView): string {
  return order.lines.map((l) => `${l.itemName} ×${l.qty}`).join(' · ')
}

/** Human total, e.g. "₦14,000". */
export function orderTotal(order: OrderView): string {
  return formatMoney(order.total)
}

/** Average response time across responded calls, as a clock label (or "—"). */
export function avgResponse(calls: CallView[]): string {
  const responded = calls.filter((c) => c.responseSeconds !== null)
  if (responded.length === 0) return '—'
  const avg = Math.round(responded.reduce((s, c) => s + (c.responseSeconds ?? 0), 0) / responded.length)
  return clock(avg)
}

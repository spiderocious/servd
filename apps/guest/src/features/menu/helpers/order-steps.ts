import type { OrderProgressOrder, OrderProgressStep } from '@servd/ui'
import type { GuestOrder } from '../../../data/use-guest-orders'

/** "November 26, 2026 at 12:30PM" — the placed-at line under "Order placed" (Figma). */
export function formatPlacedAt(iso: string): string {
  const d = new Date(iso)
  const date = d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(' ', '')
  return `${date} at ${time}`
}

/** 1569000ms → "26:09". */
export function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/**
 * The tracked order's timeline: Order placed → being prepared (with a live "Time spent") → ready →
 * served, each step done / active / pending from the order's status. A voided order collapses to
 * placed → cancelled.
 */
export function orderSteps(order: GuestOrder, now: number): OrderProgressStep[] {
  const t = order.track
  const placed: OrderProgressStep = {
    title: 'Order placed',
    detail: t ? formatPlacedAt(t.placedAt) : 'Just now',
    state: 'done',
  }
  if (order.phase === 'voided') {
    return [placed, { title: 'Order cancelled', detail: 'Ask a waiter if you have questions.', state: 'done' }]
  }
  const phase = order.phase ?? 'incoming'
  const startedMs = t ? new Date(t.startedAt ?? t.placedAt).getTime() : now
  const doneMs = t?.readyAt ? new Date(t.readyAt).getTime() : now

  const preparing: OrderProgressStep =
    phase === 'incoming'
      ? { title: 'Order is being prepared', detail: 'Waiting for the kitchen to accept it', state: 'pending' }
      : phase === 'preparing'
        ? { title: 'Order is being prepared', detail: `Time spent: ${formatElapsed(now - startedMs)}`, state: 'active' }
        : { title: 'Order was prepared', detail: `Time spent: ${formatElapsed(doneMs - startedMs)}`, state: 'done' }

  const ready: OrderProgressStep =
    phase === 'ready'
      ? { title: 'Order is ready', detail: 'A waiter is bringing it to your table', state: 'active' }
      : phase === 'served'
        ? { title: 'Order is ready', state: 'done' }
        : { title: 'Order is ready', state: 'pending' }

  const served: OrderProgressStep = { title: 'Served — enjoy your meal', state: phase === 'served' ? 'done' : 'pending' }

  return [placed, preparing, ready, served]
}

/** Map a tracked order to the progress card's tab model (+ the "Pay now" / "Paid" footer). */
export function toProgressOrder(
  order: GuestOrder,
  now: number,
  pay: { onPay: (ref: string) => void; payingRef: string | null },
): OrderProgressOrder {
  const unpaid = order.track?.paymentState === 'unpaid' && order.phase !== 'voided'
  const paid = order.track?.paymentState === 'paid'
  return {
    id: order.ref,
    label: `Order ${order.number}`,
    steps: orderSteps(order, now),
    ...(unpaid
      ? { action: { label: 'Pay now', onClick: () => pay.onPay(order.ref), loading: pay.payingRef === order.ref } }
      : {}),
    ...(paid ? { note: 'Paid' } : {}),
  }
}

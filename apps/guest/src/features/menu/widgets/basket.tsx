import { useMemo, useState } from 'react'
import { BasketPanel, OrderProgressCard, useToast } from '@servd/ui'
import { formatMoney } from '@servd/core'
import { describeLine, formatNaira, type Cart, type MenuItem } from '../../../data/use-cart'
import { DEMO_VAT_RATE, useQuote } from '../../../data/use-quote'
import { useNow, type GuestOrder } from '../../../data/use-guest-orders'
import { usePayOrder } from '../../../data/use-pay-order'
import { toProgressOrder } from '../helpers/order-steps'

/** Money for the totals rows: the server quote when we have one, else the demo estimate, else "—". */
export function useBasketTotals(tableToken: string | undefined, cart: Cart, demo: boolean) {
  const quote = useQuote(tableToken, cart.lines, !demo)
  const demoTax = Math.round(cart.subtotal * DEMO_VAT_RATE)
  if (demo) {
    return {
      subtotal: formatNaira(cart.subtotal),
      taxes: formatNaira(demoTax),
      total: formatNaira(cart.subtotal + demoTax),
      ready: true,
      error: null as string | null,
    }
  }
  const q = quote.data
  return {
    subtotal: q ? formatMoney(q.subtotal) : null,
    taxes: q ? formatMoney(q.taxTotal) : null,
    total: q ? formatMoney(q.total) : null,
    ready: Boolean(q) && !quote.isFetching,
    error: quote.isError ? 'We couldn’t work out your total. Check your connection and try again.' : null,
  }
}

/**
 * The guest basket overlay (Figma "Your basket"): the lines, note and totals from the live quote, a
 * "Go to checkout" button that opens the order summary, and — under it — the "Order in progress" card for
 * the orders already placed at this table, with live "time spent" and a Pay-now action for unpaid ones.
 */
export function Basket({
  tableToken,
  demo,
  cart,
  getItem,
  orders,
  onClose,
  onCheckout,
}: Readonly<{
  tableToken: string | undefined
  demo: boolean
  cart: Cart
  getItem: (id: string) => MenuItem
  orders: GuestOrder[]
  onClose: () => void
  onCheckout: () => void
}>) {
  const { toast } = useToast()
  const totals = useBasketTotals(tableToken, cart, demo)
  const { pay, payingRef } = usePayOrder(tableToken, (m) => toast(m, 'error'))
  const [picked, setPicked] = useState<string | null>(null)

  const live = orders.some((o) => o.phase === 'preparing')
  const now = useNow(1000, live)
  const progress = useMemo(
    () => orders.map((o) => toProgressOrder(o, now, { onPay: pay, payingRef })),
    [orders, now, pay, payingRef],
  )
  const activeId = picked && progress.some((p) => p.id === picked) ? picked : (progress[progress.length - 1]?.id ?? '')

  const lines = cart.lines.map((l) => {
    const d = describeLine(l, getItem)
    return { key: l.key, name: d.item.name, options: d.options, price: formatNaira(d.total), qty: l.qty }
  })

  return (
    <BasketPanel
      lines={lines}
      onQtyChange={cart.setQty}
      note={cart.note}
      onNoteChange={cart.setNote}
      subtotal={totals.subtotal}
      taxes={totals.taxes}
      total={totals.total}
      error={totals.error}
      checkoutDisabled={!totals.ready || lines.length === 0}
      onClose={onClose}
      onClear={cart.clear}
      onCheckout={onCheckout}
      progress={
        progress.length > 0 ? <OrderProgressCard orders={progress} activeId={activeId} onSelect={setPicked} /> : undefined
      }
    />
  )
}

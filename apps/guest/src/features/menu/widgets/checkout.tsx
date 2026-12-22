import { CheckoutSummary, useToast } from '@servd/ui'
import { describeLine, formatNaira, type Cart, type MenuItem } from '../../../data/use-cart'
import { usePlaceOrder } from '../../../data/use-place-order'
import { useBasketTotals } from './basket'

/**
 * The full-page "Order summary" → Checkout. "Checkout" places the order for this table
 * (`POST /orders/:token`): the basket is cleared, the order joins the tray under "Order in progress", and
 * the guest lands back on the basket to follow it (and pay). Steppers still work here; emptying the
 * basket returns to the menu.
 */
export function Checkout({
  tableToken,
  demo,
  cart,
  guestName,
  getItem,
  onBack,
  onPlaced,
}: Readonly<{
  tableToken: string | undefined
  demo: boolean
  cart: Cart
  /** The saved guest name when this table asks for one, else '' — sent with the order so staff can see it. */
  guestName: string
  getItem: (id: string) => MenuItem
  onBack: () => void
  /** Called with the new order's ref once it is placed. */
  onPlaced: (ref: string) => void
}>) {
  const { toast } = useToast()
  const totals = useBasketTotals(tableToken, cart, demo)
  const { place, isPlacing, errorMessage } = usePlaceOrder(tableToken)

  const lines = cart.lines.map((l) => {
    const d = describeLine(l, getItem)
    return { key: l.key, name: d.item.name, options: d.options, price: formatNaira(d.total), qty: l.qty }
  })

  async function checkout() {
    if (demo) {
      toast('This is a demo table — scan a real table’s QR code to order.', 'info')
      return
    }
    try {
      const order = await place({ lines: cart.lines, note: cart.note, guestName })
      cart.clear()
      toast('Order sent to the kitchen', 'success')
      onPlaced(order.ref)
    } catch {
      // The failure is held by the mutation and shown inline as `errorMessage`.
    }
  }

  return (
    <CheckoutSummary
      lines={lines}
      onQtyChange={cart.setQty}
      subtotal={totals.subtotal}
      taxes={totals.taxes}
      total={totals.total}
      onBack={onBack}
      onCheckout={() => void checkout()}
      checkoutLoading={isPlacing}
      checkoutDisabled={!totals.ready || lines.length === 0}
      error={errorMessage ?? totals.error}
    />
  )
}

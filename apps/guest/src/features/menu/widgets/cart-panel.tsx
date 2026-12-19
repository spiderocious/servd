import { useState } from 'react'
import { Button, Divider, Drawer, Row, Stack, Text, Textarea, useToast } from '@servd/ui'
import { ApiError, formatMoney, parseMoneyAmount, resolveError } from '@servd/core'
import { apiClient, EP, launchPayment } from '@servd/api'
import type { OrderView, PaymentView } from '../../../data/types'
import { describeLine, formatNaira, type Cart, type MenuItem } from '../../../data/use-cart'
import { useOrderTrack, type OrderPhase } from '../../../data/use-order-track'

const TRACK_COPY: Record<OrderPhase, { title: string; body: string }> = {
  incoming: { title: 'Order sent to the kitchen', body: 'The kitchen will start on it shortly.' },
  preparing: { title: 'Your order is being prepared', body: "We'll bring it to your table as soon as it's ready." },
  ready: { title: 'Your order is ready', body: 'A waiter is bringing it to your table now.' },
  served: { title: 'Order served', body: 'Enjoy your meal!' },
  voided: { title: 'Order cancelled', body: 'This order was voided by the restaurant. Ask a waiter if you have questions.' },
}

type CheckoutStatus =
  | { kind: 'idle' }
  | { kind: 'placing' }
  | { kind: 'error'; message: string }
  | { kind: 'placed'; order: OrderView }

/**
 * The basket sheet (Browse overlay): line list with per-line steppers, a kitchen note, a subtotal, and
 * "Send order". After placing, flips to an order-placed confirmation that polls the order status and
 * offers "Pay now" (launches the payment provider / mock checkout). App-local, zero-Tailwind. Ported
 * from the old `menu-cart.tsx` `CartPanel` + `OrderPlaced`.
 */
export function CartPanel({
  tableToken,
  cart,
  getItem,
  isDesktop,
  onClose,
}: Readonly<{
  tableToken: string
  cart: Cart
  getItem: (id: string) => MenuItem
  isDesktop: boolean
  onClose: () => void
}>) {
  const { toast } = useToast()
  const [status, setStatus] = useState<CheckoutStatus>({ kind: 'idle' })
  const [payBusy, setPayBusy] = useState(false)
  const empty = cart.lines.length === 0

  async function checkout() {
    setStatus({ kind: 'placing' })
    try {
      const order = await apiClient.post<OrderView>(
        EP.GUEST_ORDER(tableToken),
        {
          lines: cart.lines.map((l) => ({
            itemId: l.itemId,
            variationId: l.variationId || undefined,
            sideIds: l.sideIds,
            qty: l.qty,
          })),
          note: cart.note || undefined,
        },
        { skipAuth: true },
      )
      cart.clear()
      setStatus({ kind: 'placed', order })
    } catch (err) {
      setStatus({
        kind: 'error',
        message: err instanceof ApiError ? resolveError(err).message : 'Could not send your order. Please try again.',
      })
    }
  }

  async function pay(order: OrderView) {
    setPayBusy(true)
    try {
      const payment = await apiClient.post<PaymentView>(
        EP.GUEST_ORDER_PAY(tableToken),
        { ref: order.ref },
        { skipAuth: true },
      )
      launchPayment({
        ref: payment.ref,
        hostedUrl: payment.hostedUrl,
        amountMinor: Number(parseMoneyAmount(payment.amount.amount)),
        currencyCode: payment.amount.currencyCode,
      })
    } catch (err) {
      toast(err instanceof ApiError ? resolveError(err).message : 'Could not start payment. Please try again.', 'error')
    } finally {
      setPayBusy(false)
    }
  }

  if (status.kind === 'placed') {
    return (
      <Drawer open direction={isDesktop ? 'right' : 'bottom'} size="md" title="Order sent" onClose={onClose}>
        <OrderPlaced order={status.order} onPay={pay} payBusy={payBusy} onDone={onClose} />
      </Drawer>
    )
  }

  return (
    <Drawer open direction={isDesktop ? 'right' : 'bottom'} size="md" title="Your basket" onClose={onClose}>
      {empty ? (
        <Stack gap={4} align="center" style={{ textAlign: 'center', paddingBlock: 16 }}>
          <Text size="lg" weight="semibold">
            Your basket is empty
          </Text>
          <Text size="body-sm" tone="text-muted">
            Pick a meal from the menu and it&rsquo;ll show up here, ready to send to the kitchen.
          </Text>
          <Button variant="primary" size="md" onClick={onClose}>
            Browse the menu
          </Button>
        </Stack>
      ) : (
        <Stack gap={4}>
          <Stack gap={4}>
            {cart.lines.map((line) => {
              const { item, options, total } = describeLine(line, getItem)
              return (
                <Row key={line.key} gap={3} align="center" justify="between">
                  <Stack gap={1} style={{ minWidth: 0, flex: 1 }}>
                    <Text size="sm" weight="semibold" truncate>
                      {item.name}
                    </Text>
                    {options && (
                      <Text size="xs" tone="text-muted" truncate>
                        {options}
                      </Text>
                    )}
                    <Text size="body-sm" weight="medium" tone="text-muted">
                      {formatNaira(total)}
                    </Text>
                  </Stack>
                  <Row gap={2} align="center">
                    <Button variant="secondary" size="sm" aria-label={`Decrease ${item.name}`} onClick={() => cart.setQty(line.key, line.qty - 1)}>
                      −
                    </Button>
                    <Text size="sm" weight="medium">
                      {line.qty}
                    </Text>
                    <Button variant="secondary" size="sm" aria-label={`Increase ${item.name}`} onClick={() => cart.setQty(line.key, Math.min(99, line.qty + 1))}>
                      +
                    </Button>
                  </Row>
                </Row>
              )
            })}
          </Stack>

          <Textarea
            value={cart.note}
            maxLength={240}
            rows={2}
            placeholder="Leave a note for the kitchen"
            onChange={(e) => cart.setNote(e.target.value)}
            aria-label="Add a note for the kitchen"
          />

          <Divider />

          <Row gap={2} align="center" justify="between">
            <Text size="sm" tone="text-muted">
              Subtotal
            </Text>
            <Text size="sm" weight="semibold">
              {formatNaira(cart.subtotal)}
            </Text>
          </Row>
          <Text size="xs" tone="text-muted">
            Taxes and fees are calculated after you send your order.
          </Text>

          {status.kind === 'error' && (
            <Text size="body-sm" tone="text-danger">
              {status.message}
            </Text>
          )}

          <Button variant="primary" size="md" fullWidth loading={status.kind === 'placing'} onClick={checkout}>
            {status.kind === 'placing' ? 'Sending to the kitchen…' : 'Send order'}
          </Button>
        </Stack>
      )}
    </Drawer>
  )
}

/** Order-placed confirmation; polls the order status and offers Pay now. */
function OrderPlaced({
  order,
  onPay,
  payBusy,
  onDone,
}: Readonly<{ order: OrderView; onPay: (order: OrderView) => void; payBusy: boolean; onDone: () => void }>) {
  const count = order.lines.reduce((n, l) => n + l.qty, 0)
  const { phase } = useOrderTrack(order.ref)
  const copy = TRACK_COPY[phase ?? 'incoming']
  return (
    <Stack gap={4} align="center" style={{ textAlign: 'center', paddingBlock: 16 }}>
      <Text size="lg" weight="semibold">
        {copy.title}
      </Text>
      <Text size="body-sm" tone="text-muted">
        {count} {count === 1 ? 'item' : 'items'} · {formatMoney(order.total)}. {copy.body}
      </Text>
      <Stack gap={2} style={{ width: '100%' }}>
        <Button variant="primary" size="md" fullWidth loading={payBusy} onClick={() => onPay(order)}>
          Pay now
        </Button>
        <Button variant="ghost" size="sm" fullWidth onClick={onDone}>
          Back to the menu
        </Button>
      </Stack>
    </Stack>
  )
}

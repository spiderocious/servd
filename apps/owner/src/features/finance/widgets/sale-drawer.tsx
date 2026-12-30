// @figma-part "Drawer" (owner.finance-sales)
import { formatMoney } from '@servd/core'
import { Badge, Box, Button, Divider, Drawer, Row, Spacer, Spinner, Stack, Text, useToast } from '@servd/ui'
import type { BadgeProps } from '@servd/ui'
import { useRefundPayment, useSaleDetail, useSalePayments } from '../api/use-finance'
import type { PaymentState } from '../types/finance'

const SALE_BADGE: Record<PaymentState, { variant: BadgeProps['variant']; label: string }> = {
  paid: { variant: 'positive', label: 'Paid' },
  refunded: { variant: 'negative', label: 'Refunded' },
  partial: { variant: 'warning', label: 'Part-refunded' },
  unpaid: { variant: 'default', label: 'Unpaid' },
}
// `paymentMode` carries either a payment METHOD (card/transfer/ussd/cash) or a pay-TIMING mode
// (`after` = pay after ordering / at the table, `before` = pay upfront). Map both so the drawer never
// leaks a raw enum token (BUG-NEW-O10); anything unmapped is title-cased rather than shown verbatim.
const METHOD_LABEL: Record<string, string> = {
  card: 'Card',
  transfer: 'Bank transfer',
  ussd: 'USSD',
  cash: 'Cash',
  after: 'Paid at table',
  before: 'Paid upfront',
}

/** A human label for a payment mode: the mapped value, or a title-cased fallback for any new token. */
function paymentModeLabel(mode: string): string {
  if (METHOD_LABEL[mode]) return METHOD_LABEL[mode]
  if (!mode) return '—'
  return mode.charAt(0).toUpperCase() + mode.slice(1)
}

const dateLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })

function Line({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <Row gap={4} align="start">
      <Text size="sm" tone="text-muted">
        {label}
      </Text>
      <Spacer grow />
      <Text size="sm">{value}</Text>
    </Row>
  )
}

/**
 * The sale detail drawer. Opened from an archive row — the row is header+total only, so the full
 * order and its payments are fetched here. Shows net received, the sale breakdown, and a refund
 * action (a money action, so it confirms first). Ports `SaleDrawer` (owner-finance-screen.tsx).
 */
export function SaleDrawer({
  saleId,
  tableLabels,
  onClose,
}: Readonly<{ saleId: string | null; tableLabels: Map<string, string>; onClose: () => void }>) {
  const { toast } = useToast()
  const saleQ = useSaleDetail(saleId)
  const paymentsQ = useSalePayments(saleId)
  const refundM = useRefundPayment()

  const sale = saleQ.data
  const payments = paymentsQ.data ?? []

  const refundable = payments.find((p) => p.status === 'successful')
  const refundedTotal = payments
    .filter((p) => p.status === 'refunded' || p.status === 'partial')
    .reduce((sum, p) => sum + Number(p.amount.amount), 0)
  const paidTotal = payments
    .filter((p) => p.status === 'successful' || p.status === 'refunded' || p.status === 'partial')
    .reduce((sum, p) => sum + Number(p.amount.amount), 0)

  const badge = sale ? SALE_BADGE[sale.paymentState] : null

  async function handleRefund() {
    if (!refundable) return
    if (!window.confirm('Refund this payment in full? This cannot be undone.')) return
    try {
      await refundM.mutateAsync(refundable.id)
      toast('Refund issued', 'success')
    } catch {
      toast('Could not issue the refund.', 'error')
    }
  }

  return (
    <Drawer open={!!saleId} onClose={onClose} title={sale ? `Sale #${sale.ref}` : 'Sale'}>
      {saleQ.isLoading || !sale ? (
        <Box py={8}>
          <Spinner size="lg" />
        </Box>
      ) : (
        <Stack gap={5}>
          {badge ? (
            <Row gap={2} align="center">
              <Badge variant={badge.variant}>{badge.label}</Badge>
            </Row>
          ) : null}

          <Stack gap={1}>
            <Text size="sm" tone="text-muted">
              Net received
            </Text>
            <Text size="2xl" weight="medium">
              {formatMoney({
                amount: paidTotal - refundedTotal,
                currency: sale.total.currency,
                currencyCode: sale.total.currencyCode,
              })}
            </Text>
            <Text size="sm" tone="text-muted">
              {paidTotal === 0
                ? 'Not paid yet'
                : refundedTotal > 0
                  ? `${formatMoney({ amount: paidTotal, currency: sale.total.currency, currencyCode: sale.total.currencyCode })} paid · ${formatMoney({ amount: refundedTotal, currency: sale.total.currency, currencyCode: sale.total.currencyCode })} refunded`
                  : `${formatMoney({ amount: paidTotal, currency: sale.total.currency, currencyCode: sale.total.currencyCode })} paid · nothing refunded`}
            </Text>
          </Stack>

          <Box radius="card" p={4} bg="page">
            <Stack gap={2}>
              <Line label="Date" value={dateLabel(sale.placedAt)} />
              <Line label="Table" value={sale.tableId ? (tableLabels.get(sale.tableId) ?? '—') : '—'} />
              <Line label="Paid with" value={paymentModeLabel(sale.paymentMode)} />
              <Line label="Payment reference" value={refundable?.ref ?? payments[0]?.ref ?? '—'} />
            </Stack>
          </Box>

          <Box radius="card" p={4} bg="page">
            <Stack gap={1}>
              <Line label="Subtotal" value={formatMoney(sale.subtotal)} />
              <Line label="VAT (7.5%)" value={formatMoney(sale.taxTotal)} />
              <Line label="Service charge" value={formatMoney(sale.serviceCharge)} />
              <Divider />
              <Row gap={4} align="center">
                <Text weight="medium">Total</Text>
                <Spacer grow />
                <Text weight="medium">{formatMoney(sale.total)}</Text>
              </Row>
            </Stack>
          </Box>

          <Row gap={3} align="center">
            <Button
              variant="secondary"
              onClick={handleRefund}
              disabled={!refundable}
              loading={refundM.isPending}
            >
              Refund
            </Button>
            <Spacer grow />
            <Button variant="ghost" onClick={() => toast("Receipt download isn't wired up yet", 'info')}>
              Download receipt
            </Button>
          </Row>
        </Stack>
      )}
    </Drawer>
  )
}

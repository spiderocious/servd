import { formatMoney, formatMoneyWhole } from '@servd/core'
import { Box, Row, Spacer, Stack, Text } from '@servd/ui'
import type { PaymentSlice } from '../types/reports'

const METHOD_COLOR: Record<string, string> = {
  card: 'var(--color-brand)',
  Card: 'var(--color-brand)',
  transfer: '#1b6b3a',
  Transfer: '#1b6b3a',
  ussd: '#8a5a06',
  USSD: '#8a5a06',
  cash: '#1e3a8a',
  Cash: '#1e3a8a',
}

const METHOD_LABEL: Record<string, string> = {
  card: 'Card',
  transfer: 'Bank transfer',
  ussd: 'USSD',
  cash: 'Cash',
}

/**
 * One payment method's share card: a colored dot + label + share%, the amount, payments·fees, and a
 * share meter. Ports `MethodCard` (owner-reports-payments-screen.tsx). The dot and meter fill are
 * dynamic colors, so they use inline `style` (allowed in screens; Tailwind classes are not).
 */
export function MethodCard({
  slice,
  totalMinor,
}: Readonly<{ slice: PaymentSlice; totalMinor: number }>) {
  const amountMinor = Number(slice.amount.amount)
  const share = totalMinor > 0 ? Math.round((amountMinor / totalMinor) * 100) : 0
  const color = METHOD_COLOR[slice.method] ?? '#6b7280'
  const label = METHOD_LABEL[slice.method.toLowerCase()] ?? slice.method

  return (
    <Box border="border" radius="card" p={4} bg="panel">
      <Stack gap={2}>
        <Row gap={2} align="center">
          <span
            aria-hidden="true"
            style={{ width: 8, height: 8, borderRadius: 9999, background: color, flexShrink: 0 }}
          />
          <Text size="base" tone="text-muted" truncate>
            {label}
          </Text>
          <Spacer grow />
          <Text size="sm" tone="text-muted">
            {share}%
          </Text>
        </Row>
        <Text size="2xl" weight="medium">
          {formatMoneyWhole(slice.amount)}
        </Text>
        <Text size="sm" tone="text-muted">
          {slice.payments.toLocaleString('en-NG')} payments · {formatMoney(slice.fee)} fees
        </Text>
        <div
          role="meter"
          aria-label={`${label} share`}
          aria-valuenow={share}
          aria-valuemin={0}
          aria-valuemax={100}
          style={{
            marginTop: 4,
            height: 6,
            borderRadius: 9999,
            overflow: 'hidden',
            background: 'var(--color-kbd-bg)',
          }}
        >
          <div style={{ height: '100%', width: `${share}%`, background: color, borderRadius: 9999 }} />
        </div>
      </Stack>
    </Box>
  )
}

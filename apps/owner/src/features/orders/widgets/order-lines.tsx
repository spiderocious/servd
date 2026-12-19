import { formatMoney } from '@servd/core'
import { Box, Row, Spacer, Stack, Text } from '@servd/ui'
import { Receipt } from '@icons'
import type { OrderLineView, OrderView } from '../types/orders'

function lineOptions(l: OrderLineView): string {
  return [l.variationLabel, ...l.sideLabels].filter(Boolean).join(' · ')
}

/** The itemized lines of an order (qty chip, name, options, line total) plus the order note. Ports
 * `OrderLines` (owner-orders-screen.tsx). Shared by the board card and the detail modal. */
export function OrderLines({ order }: Readonly<{ order: OrderView }>) {
  return (
    <Stack gap={3}>
      {order.lines.map((l) => (
        <Row key={l.id} gap={3} align="start">
          <Box bg="badge-bg" radius="input" px={2} py={1}>
            <Text size="sm" weight="semibold">
              {l.qty}×
            </Text>
          </Box>
          <Stack gap={1}>
            <Text>{l.itemName}</Text>
            {lineOptions(l) ? (
              <Text size="sm" tone="text-muted">
                {lineOptions(l)}
              </Text>
            ) : null}
          </Stack>
          <Spacer grow />
          <Text size="sm">{formatMoney(l.lineTotal)}</Text>
        </Row>
      ))}
      {order.note ? (
        <Box bg="page" radius="input" p={3}>
          <Row gap={2} align="start">
            <Receipt size={16} />
            <Text size="sm">{order.note}</Text>
          </Row>
        </Box>
      ) : null}
    </Stack>
  )
}

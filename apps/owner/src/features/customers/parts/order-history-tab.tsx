import { useMemo, useState } from 'react'
import { Show } from 'meemaw'
import { formatMoneyWhole } from '@servd/core'
import { Badge, DataTable, QueryState, Row, Stack, Text } from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { useCustomerOrders } from '../api/use-customers'
import type { CustomerOrderRow } from '../types/customers'
import { formatWhenTime } from '../helpers/format-when'

/**
 * Detail tab · Order history (Figma 6329:117959): the customer's recent orders. Shows the first page
 * with "Showing N of M orders · View all"; "View all" reveals the remaining pages.
 */
export function OrderHistoryTab({ phone }: Readonly<{ phone: string }>) {
  const [page, setPage] = useState(1)
  const query = useCustomerOrders(phone, page)

  const columns = useMemo<DataTableColumn<CustomerOrderRow>[]>(
    () => [
      { key: 'ref', header: 'Order', cardTitle: true, cell: (o) => <Text weight="medium">{o.ref}</Text> },
      { key: 'date', header: 'Date', cell: (o) => <Text tone="text-muted">{formatWhenTime(o.placedAt)}</Text> },
      { key: 'table', header: 'Table', cell: (o) => <Text>{o.tableLabel || 'Takeaway'}</Text> },
      { key: 'items', header: 'Items', cell: (o) => <Text>{o.items}</Text> },
      {
        key: 'payment',
        header: 'Payment',
        cell: (o) => (
          <Badge variant={o.paymentState === 'paid' ? 'positive' : 'default'} dot size="sm">
            {o.paymentState === 'paid' ? 'Paid' : o.paymentState}
          </Badge>
        ),
      },
      { key: 'total', header: 'Total', cell: (o) => <Text>{formatMoneyWhole(o.total)}</Text> },
    ],
    [],
  )

  return (
    <QueryState
      query={query}
      skeleton={<DataTable<CustomerOrderRow> columns={columns} rows={[]} rowKey={(o) => o.id} loading />}
    >
      {(data) => {
        const shownSoFar = (page - 1) * data.pageSize + data.orders.length
        const hasMore = shownSoFar < data.total
        return (
          <Stack gap={3}>
            <DataTable<CustomerOrderRow> columns={columns} rows={data.orders} rowKey={(o) => o.id} />
            {/* Figma footer (6329:118134): "Showing 6 of 12 orders · View all" — "View all" is an
                inline blue text link, not a filled button. */}
            <Row gap={1} align="center">
              <Text tone="text-muted" size="sm">
                Showing {shownSoFar} of {data.total} orders
              </Text>
              <Show when={hasMore}>
                <Text tone="text-muted" size="sm">
                  ·
                </Text>
                <button type="button" onClick={() => setPage((p) => p + 1)}>
                  <Text size="sm" weight="medium" tone="text-link">
                    View all
                  </Text>
                </button>
              </Show>
            </Row>
          </Stack>
        )
      }}
    </QueryState>
  )
}

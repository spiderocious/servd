import { useMemo } from 'react'
import { formatMoneyWhole } from '@servd/core'
import { Badge, DataTable, QueryState, Stack, Text } from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { useCustomerOrders } from '../api/use-customers'
import type { CustomerOrderRow } from '../types/customers'
import { formatWhenTime } from '../helpers/format-when'

/** Detail tab · Order history (Figma 6329:117959): the customer's recent orders (first page). */
export function OrderHistoryTab({ phone }: Readonly<{ phone: string }>) {
  const query = useCustomerOrders(phone, 1)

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
      { key: 'total', header: 'Total', align: 'end', cell: (o) => <Text>{formatMoneyWhole(o.total)}</Text> },
    ],
    [],
  )

  return (
    <QueryState
      query={query}
      skeleton={<DataTable<CustomerOrderRow> columns={columns} rows={[]} rowKey={(o) => o.id} loading />}
    >
      {(data) => (
        <Stack gap={3}>
          <DataTable<CustomerOrderRow> columns={columns} rows={data.orders} rowKey={(o) => o.id} />
          <Text tone="text-muted" size="sm">
            Showing {data.orders.length} of {data.total} orders
          </Text>
        </Stack>
      )}
    </QueryState>
  )
}

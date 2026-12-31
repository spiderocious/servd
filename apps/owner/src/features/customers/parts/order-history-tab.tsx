import { useMemo, useState } from 'react'
import { Show } from 'meemaw'
import {
  Badge,
  Box,
  Button,
  DataTable,
  Input,
  LinkButton,
  QueryState,
  Row,
  Stack,
  Text,
} from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { CreditCard, Landmark, Search, SlidersHorizontal } from '@icons'
import { useCustomerOrders } from '../api/use-customers'
import type { CustomerOrderRow, OrderFilter } from '../types/customers'
import { emptyOrderFilter } from '../types/customers'
import { formatWhenTime } from '../helpers/format-when'
import { OrderFilterSheet } from './order-filter-sheet'

/** Payment-method cell: an icon + label (Card / Bank transfer). */
function PaymentMethod({ state }: Readonly<{ state: string }>) {
  const bank = state.toLowerCase().includes('bank') || state.toLowerCase().includes('transfer')
  return (
    <Row gap={1} align="center">
      {bank ? <Landmark size={14} /> : <CreditCard size={14} />}
      <Text>{bank ? 'Bank transfer' : 'Card'}</Text>
    </Row>
  )
}

/**
 * Detail tab · Order history (Figma 6338:120229): a search box + "Filter view", the orders table
 * (Order ID · Table · Items · Payment method · Status · Date · View QR), and a
 * "Showing N of M orders · View all" footer. The "Filter view" button opens the Filter sheet.
 */
export function OrderHistoryTab({ phone }: Readonly<{ phone: string }>) {
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState<OrderFilter>(emptyOrderFilter)
  const [sheetOpen, setSheetOpen] = useState(false)
  const query = useCustomerOrders(phone, page, filter)

  const columns = useMemo<DataTableColumn<CustomerOrderRow>[]>(
    () => [
      { key: 'ref', header: 'Order ID', cardTitle: true, cell: (o) => <Text weight="medium">{o.ref}</Text> },
      { key: 'table', header: 'Table', cell: (o) => <Text>{o.tableLabel || 'Takeaway'}</Text> },
      { key: 'items', header: 'Items', cell: (o) => <Text>{o.items}</Text> },
      { key: 'payment', header: 'Payment method', cell: (o) => <PaymentMethod state={o.paymentState} /> },
      {
        key: 'status',
        header: 'Status',
        cell: (o) => (
          <Badge variant={o.paymentState === 'paid' ? 'positive' : 'default'} dot size="sm">
            {o.paymentState === 'paid' ? 'Paid' : o.paymentState}
          </Badge>
        ),
      },
      { key: 'date', header: 'Date', cell: (o) => <Text tone="text-muted">{formatWhenTime(o.placedAt)}</Text> },
      {
        key: 'qr',
        header: '',
        align: 'end',
        cell: (o) => (
          <LinkButton variant="ghost" size="sm" href={`#order-${o.id}`} onClick={(e) => e.preventDefault()}>
            View QR
          </LinkButton>
        ),
      },
    ],
    [],
  )

  const applyFilter = (next: OrderFilter) => {
    setFilter(next)
    setPage(1)
    setSheetOpen(false)
  }

  return (
    <Stack gap={4}>
      {/* Figma 6338:121988 — search + Filter view (Download CSV lives on the list screen). */}
      <Row gap={3} align="center">
        <Box style={{ flex: 1, minWidth: 0 }}>
          <Input
            value={filter.search}
            onChange={(e) => {
              setFilter({ ...filter, search: e.target.value })
              setPage(1)
            }}
            placeholder="Search order ID or dish"
            leftElement={<Search size={16} />}
            aria-label="Search orders"
          />
        </Box>
        <Button variant="secondary" leftIcon={<SlidersHorizontal size={16} />} onClick={() => setSheetOpen(true)}>
          Filter view
        </Button>
      </Row>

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

              <OrderFilterSheet
                open={sheetOpen}
                filter={filter}
                tables={data.tables}
                resultCount={data.total}
                onApply={applyFilter}
                onClose={() => setSheetOpen(false)}
              />
            </Stack>
          )
        }}
      </QueryState>
    </Stack>
  )
}

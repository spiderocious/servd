import { useMemo } from 'react'
import { formatMoneyWhole } from '@servd/core'
import { DataTable, QueryState, Stack, Text } from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
// (SummaryCard removed — the 3 KPIs now live above the tab in the detail screen.)
import { useCustomerUsual } from '../api/use-customers'
import type { CustomerUsual, UsualItemRow } from '../types/customers'
import { formatWhen, formatDate } from '../helpers/format-when'

/**
 * Detail tab · Usually orders (Figma 6340:122084): per-dish habits —
 * Dish · Times ordered · Usual choice · Last ordered · Spent — with a "Based on N orders since …"
 * footer. The three KPI cards (Usual table / Spent per visit / Takeaway) are rendered above by the
 * detail screen, not here.
 */
export function UsualOrdersTab({
  phone,
  firstVisit,
}: Readonly<{ phone: string; firstVisit: string }>) {
  const query = useCustomerUsual(phone, true)

  const columns = useMemo<DataTableColumn<UsualItemRow>[]>(
    () => [
      {
        key: 'dish',
        header: 'Dish',
        cardTitle: true,
        cell: (d) => <Text>{d.dish}</Text>,
      },
      { key: 'times', header: 'Times ordered', cell: (d) => <Text>{d.timesOrdered} times</Text> },
      {
        key: 'choice',
        header: 'Usual choice',
        cell: (d) => <Text>{d.usualChoice || '—'}</Text>,
      },
      {
        key: 'last',
        header: 'Last ordered',
        cell: (d) => <Text>{formatWhen(d.lastOrdered)}</Text>,
      },
      {
        key: 'spent',
        header: 'Spent',
        align: 'end',
        cell: (d) => <Text weight="medium">{formatMoneyWhole(d.spent)}</Text>,
      },
    ],
    [],
  )

  return (
    <QueryState
      query={query}
      skeleton={
        <DataTable<UsualItemRow> columns={columns} rows={[]} rowKey={(d) => d.dish} loading />
      }
    >
      {(data: CustomerUsual) => {
        const totalOrders = data.summary.usualTableVisits + data.summary.takeawayVisits
        return (
          <Stack gap={4}>
            <DataTable<UsualItemRow> columns={columns} rows={data.items} rowKey={(d) => d.dish} />
            <Text tone="text-muted" size="sm">
              Based on {totalOrders} order{totalOrders === 1 ? '' : 's'}
              {firstVisit ? ` since ${formatDate(firstVisit)}` : ''}
            </Text>
          </Stack>
        )
      }}
    </QueryState>
  )
}

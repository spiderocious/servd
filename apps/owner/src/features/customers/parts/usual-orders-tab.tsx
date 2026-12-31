import { useMemo } from 'react'
import { formatMoneyWhole } from '@servd/core'
import type { Money } from '@servd/core'
import { Badge, Box, DataTable, Grid, QueryState, Stack, Text } from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { useCustomerUsual } from '../api/use-customers'
import type { CustomerUsual, UsualItemRow } from '../types/customers'
import { formatWhen } from '../helpers/format-when'

function SummaryCard({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <Box p={5} radius="card" border="border">
      <Stack gap={1}>
        <Text size="xs" tone="text-muted">
          {label.toUpperCase()}
        </Text>
        <Text weight="medium">{value}</Text>
      </Stack>
    </Box>
  )
}

/**
 * Detail tab · Usually orders (Figma 6329:118409): per-dish habits — Dish · Times ordered · Usual
 * choice · Last ordered · (Top-pick pill) · Spent — plus the three summary cards (Usual table · Each
 * visit · Takeaway).
 */
export function UsualOrdersTab({
  phone,
  averageOrder,
}: Readonly<{ phone: string; averageOrder: Money }>) {
  const query = useCustomerUsual(phone, true)

  const columns = useMemo<DataTableColumn<UsualItemRow>[]>(
    () => [
      {
        key: 'dish',
        header: 'Dish',
        cardTitle: true,
        cell: (d) => <Text weight="medium">{d.dish}</Text>,
      },
      {
        key: 'times',
        header: 'Times ordered',
        cell: (d) => <Text>{d.timesOrdered} times</Text>,
      },
      {
        key: 'choice',
        header: 'Usual choice',
        cell: (d) => <Text tone="text-muted">{d.usualChoice || '—'}</Text>,
      },
      {
        key: 'last',
        header: 'Last ordered',
        cell: (d) => <Text tone="text-muted">{formatWhen(d.lastOrdered)}</Text>,
      },
      {
        key: 'pick',
        header: '',
        cell: (d) =>
          d.topPick ? (
            <Badge variant="positive" dot size="sm">
              Top pick
            </Badge>
          ) : null,
      },
      {
        key: 'spent',
        header: 'Spent',
        align: 'end',
        cell: (d) => <Text>{formatMoneyWhole(d.spent)}</Text>,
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
        const totalVisits = data.summary.usualTableVisits + data.summary.takeawayVisits
        const itemsPerVisit =
          totalVisits > 0
            ? Math.round(data.items.reduce((n, d) => n + d.timesOrdered, 0) / totalVisits)
            : 0
        return (
          <Stack gap={5}>
            <DataTable<UsualItemRow> columns={columns} rows={data.items} rowKey={(d) => d.dish} />
            <Grid cols={{ base: 1, md: 3 }} gap={4}>
              <SummaryCard
                label="Usual table"
                value={
                  data.summary.usualTable
                    ? `${data.summary.usualTable} · ${data.summary.usualTableVisits} of ${totalVisits} visits`
                    : 'Takeaway'
                }
              />
              <SummaryCard
                label="Each visit"
                value={
                  totalVisits > 0
                    ? `About ${itemsPerVisit} item${itemsPerVisit === 1 ? '' : 's'} · ${formatMoneyWhole(averageOrder)}`
                    : '—'
                }
              />
              <SummaryCard
                label="Takeaway"
                value={`${data.summary.takeawayVisits} of ${totalVisits} visits`}
              />
            </Grid>
          </Stack>
        )
      }}
    </QueryState>
  )
}

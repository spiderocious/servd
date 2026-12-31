import { useMemo } from 'react'
import { formatMoneyWhole } from '@servd/core'
import { Badge, Box, DataTable, Grid, QueryState, Row, Stack, Text } from '@servd/ui'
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

/** Detail tab · Usually orders (Figma 6329:118409): per-dish habits + the three summary cards. */
export function UsualOrdersTab({ phone }: Readonly<{ phone: string }>) {
  const query = useCustomerUsual(phone, true)

  const columns = useMemo<DataTableColumn<UsualItemRow>[]>(
    () => [
      {
        key: 'dish',
        header: 'Dish',
        cardTitle: true,
        cell: (d) => (
          <Row gap={2} align="center">
            <Text weight="medium">{d.dish}</Text>
            {d.topPick ? (
              <Badge variant="positive" dot size="sm">
                Top pick
              </Badge>
            ) : null}
          </Row>
        ),
      },
      { key: 'times', header: 'Times ordered', cell: (d) => <Text>{d.timesOrdered} times</Text> },
      { key: 'last', header: 'Last ordered', cell: (d) => <Text tone="text-muted">{formatWhen(d.lastOrdered)}</Text> },
      { key: 'spent', header: 'Spent', align: 'end', cell: (d) => <Text>{formatMoneyWhole(d.spent)}</Text> },
    ],
    [],
  )

  return (
    <QueryState
      query={query}
      skeleton={<DataTable<UsualItemRow> columns={columns} rows={[]} rowKey={(d) => d.dish} loading />}
    >
      {(data: CustomerUsual) => (
        <Stack gap={5}>
          <DataTable<UsualItemRow> columns={columns} rows={data.items} rowKey={(d) => d.dish} />
          <Grid cols={3} gap={4}>
            <SummaryCard
              label="Usual table"
              value={
                data.summary.usualTable
                  ? `${data.summary.usualTable} · ${data.summary.usualTableVisits} of ${data.summary.usualTableVisits + data.summary.takeawayVisits} visits`
                  : '—'
              }
            />
            <SummaryCard
              label="Each visit"
              value={
                data.items.length > 0
                  ? `About ${Math.round(
                      data.items.reduce((n, d) => n + d.timesOrdered, 0) /
                        Math.max(1, data.summary.usualTableVisits + data.summary.takeawayVisits),
                    )} items`
                  : '—'
              }
            />
            <SummaryCard label="Takeaway" value={`${data.summary.takeawayVisits} visits`} />
          </Grid>
        </Stack>
      )}
    </QueryState>
  )
}

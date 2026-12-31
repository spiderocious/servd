import { useState } from 'react'
import { FilterSheet, Select, Stack, Text } from '@servd/ui'
import type { OrderFilter, TableOption } from '../types/customers'
import { emptyOrderFilter } from '../types/customers'
import { dateRangeToFilter, filterToDateRange } from '../helpers/order-filter-range'

interface OrderFilterSheetProps {
  open: boolean
  filter: OrderFilter
  tables: TableOption[]
  /** Count shown on the apply button ("Show N orders") — the current result total. */
  resultCount: number
  onApply: (next: OrderFilter) => void
  onClose: () => void
}

/**
 * The "Filter orders" sheet (Figma 6340:125801): Date range · Table · Payment method, with "Clear all"
 * and "Show N orders". Edits a draft copy; applies on confirm. Bottom sheet on mobile, modal on desktop.
 */
export function OrderFilterSheet({
  open,
  filter,
  tables,
  resultCount,
  onApply,
  onClose,
}: Readonly<OrderFilterSheetProps>) {
  const [draft, setDraft] = useState<OrderFilter>(filter)

  // Re-seed the draft whenever the sheet opens with the live filter.
  const [seenOpen, setSeenOpen] = useState(open)
  if (open !== seenOpen) {
    setSeenOpen(open)
    if (open) setDraft(filter)
  }

  const range = filterToDateRange(draft)

  return (
    <FilterSheet
      open={open}
      title="Filter orders"
      applyLabel={`Show ${resultCount} order${resultCount === 1 ? '' : 's'}`}
      onApply={() => onApply(draft)}
      onClear={() => setDraft(emptyOrderFilter)}
      onClose={onClose}
    >
      <Stack gap={2}>
        <Text size="sm" weight="medium">
          Date
        </Text>
        <Select
          value={range}
          onChange={(e) => setDraft({ ...draft, ...dateRangeToFilter(e.target.value) })}
          aria-label="Date range"
        >
          <option value="all">All time</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
          <option value="365">Last year</option>
        </Select>
      </Stack>

      <Stack gap={2}>
        <Text size="sm" weight="medium">
          Table
        </Text>
        <Select
          value={draft.tableId}
          onChange={(e) => setDraft({ ...draft, tableId: e.target.value })}
          aria-label="Table"
        >
          <option value="">Any table</option>
          {tables.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </Select>
      </Stack>

      <Stack gap={2}>
        <Text size="sm" weight="medium">
          Payment method
        </Text>
        <Select
          value={draft.paymentState}
          onChange={(e) => setDraft({ ...draft, paymentState: e.target.value })}
          aria-label="Payment method"
        >
          <option value="">Card and bank transfer</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
        </Select>
      </Stack>
    </FilterSheet>
  )
}

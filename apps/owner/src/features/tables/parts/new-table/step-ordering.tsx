import { Box, FieldLabel, Select, Stack, Text } from '@servd/ui'
import type { TableMenuGroup } from '../../api/use-tables'
import { MenuGroupChecklist } from '../../widgets/menu-group-checklist'
import { SwitchRow } from '../../widgets/switch-row'
import { TableSummaryCard } from '../../widgets/table-summary-card'
import type { NewTableForm } from './new-table-form'

export interface StepOrderingProps {
  form: NewTableForm
  groups: TableMenuGroup[]
  /** The ids ticked right now (the live groups until the owner changes them). */
  selectedGroupIds: string[]
  summary: { tag: string; name: string; meta: string }
  onChange: (patch: Partial<NewTableForm>) => void
  onEditDetails: () => void
}

/** Step 2 — recap of the table, which menu groups it shows, and the ordering switches. */
export function StepOrdering({ form, groups, selectedGroupIds, summary, onChange, onEditDetails }: Readonly<StepOrderingProps>) {
  return (
    <Stack gap={5}>
      <TableSummaryCard tag={summary.tag} name={summary.name} meta={summary.meta} onEdit={onEditDetails} />

      <MenuGroupChecklist
        groups={groups}
        selectedIds={selectedGroupIds}
        onChange={(menuGroupIds) => onChange({ menuGroupIds, menuGroupsTouched: true })}
      />

      <Box bg="page" style={{ borderRadius: 10, padding: '12px 14px' }}>
        <SwitchRow
          label="Accept orders from this table"
          description="Turn off to pause ordering without reprinting the QR"
          checked={form.acceptOrders}
          onChange={(acceptOrders) => onChange({ acceptOrders })}
        />
      </Box>

      <SwitchRow
        label="Ask for guest details"
        help="Guests are invited to share their name and phone when ordering — both optional, and they see why before they share. Appears in Customers."
        checked={form.requireGuestName}
        onChange={(requireGuestName) => onChange({ requireGuestName })}
      />

      <Stack gap={2}>
        <FieldLabel
          htmlFor="new-table-pay-timing"
          help="“After service” is the dine-in default. “Before service” asks guests to pay in-app before the kitchen gets the order."
        >
          When guests pay
        </FieldLabel>
        <Select
          id="new-table-pay-timing"
          value={form.payTiming}
          onChange={(e) => onChange({ payTiming: e.target.value === 'before' ? 'before' : 'after' })}
        >
          <option value="after">After service</option>
          <option value="before">Before service</option>
        </Select>
      </Stack>

      <Text size="xs" tone="text-muted">
        You can change these any time from the table’s QR page.
      </Text>
    </Stack>
  )
}

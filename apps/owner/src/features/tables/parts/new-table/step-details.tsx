// @figma-part "Action · Add a new area" (owner.tables)
import { FieldLabel, FormField, Input, NumberStepper, Row, Select, Stack, Textarea } from '@servd/ui'
import type { OwnerArea } from '../../types/tables'
import type { NewTableForm } from './new-table-form'

export interface StepDetailsProps {
  form: NewTableForm
  areas: OwnerArea[]
  /** Inline error for the name field. */
  nameError?: string
  onChange: (patch: Partial<NewTableForm>) => void
}

/** Step 1 — name, area, seats, and an optional note for staff. */
export function StepDetails({ form, areas, nameError, onChange }: Readonly<StepDetailsProps>) {
  return (
    <Stack gap={5}>
      <FormField
        label="Table name"
        htmlFor="table-name"
        hint="↳  Shown to guests and on the kitchen ticket"
        {...(nameError ? { error: nameError } : {})}
      >
        <Input
          id="table-name"
          value={form.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="e.g. Table 8"
          autoFocus
          maxLength={60}
        />
      </FormField>

      <Row gap={3} align="start">
        <div style={{ flex: 1, minWidth: 0 }}>
          <FormField label="Area" htmlFor="table-area">
            <Select
              id="table-area"
              value={form.areaId}
              onChange={(e) => onChange({ areaId: e.target.value })}
              placeholder="No area"
            >
              {areas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </Select>
          </FormField>
        </div>
        <Stack gap={2}>
          <FieldLabel>Seats</FieldLabel>
          <NumberStepper label="Seats" value={form.seats} min={1} max={99} onChange={(seats) => onChange({ seats })} />
        </Stack>
      </Row>

      <Stack gap={2}>
        <FieldLabel htmlFor="table-note" hint="(optional)">
          Note for staff
        </FieldLabel>
        <Textarea
          id="table-note"
          rows={3}
          value={form.note}
          onChange={(e) => onChange({ note: e.target.value })}
          placeholder="e.g. Near the kids’ corner, bring a high chair"
          maxLength={200}
        />
      </Stack>
    </Stack>
  )
}

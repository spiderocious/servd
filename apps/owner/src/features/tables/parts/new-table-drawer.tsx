import { useState } from 'react'
import { ApiError, resolveError } from '@servd/core'
import { Button, Drawer, FormField, Input, Row, Select, Stack, useToast } from '@servd/ui'
import { useCreateTable } from '../api/use-tables'
import type { OwnerArea } from '../types/tables'

/**
 * The "New table" drawer. A single-step create form (label, area, seats) that POSTs a new table.
 * Simplified from the old 3-step `NewTableDrawer` (details → ordering → QR) — the ordering/menu-group
 * step and the QR-reveal step are deferred (the backend creates the table + QR in one call; the extra
 * steps were UI-only). Inline errors over toasts for validation, per the persona.
 */
export function NewTableDrawer({
  areas,
  branchId,
  onClose,
}: {
  areas: OwnerArea[]
  /** The branch the new table belongs to (resolved by the caller: the default/sole branch). The
   * backend requires a valid branchId — an empty one is a 422 (SV-TBL-ERR-0001). */
  branchId: string
  onClose: () => void
}) {
  const { toast } = useToast()
  const create = useCreateTable()

  const [label, setLabel] = useState('')
  const [areaId, setAreaId] = useState('')
  const [seats, setSeats] = useState('4')
  const [error, setError] = useState<string | null>(null)

  function submit() {
    const trimmed = label.trim()
    if (!trimmed) {
      setError('Give the table a name, e.g. “T1” or “Window 2”.')
      return
    }
    if (!branchId) {
      setError('We couldn’t find a branch for this table. Refresh and try again.')
      return
    }
    const seatCount = Number(seats)
    create.mutate(
      {
        branchId,
        areaId: areaId || null,
        label: trimmed,
        seats: Number.isFinite(seatCount) && seatCount > 0 ? seatCount : 2,
      },
      {
        onSuccess: () => {
          toast(`${trimmed} added`, 'success')
          onClose()
        },
        onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not create the table.', 'error'),
      },
    )
  }

  return (
    <Drawer open onClose={onClose} title="New table">
      <Stack gap={5}>
        <FormField label="Table name" htmlFor="table-label" error={error ?? undefined} required>
          <Input
            id="table-label"
            value={label}
            onChange={(e) => {
              setLabel(e.target.value)
              if (error) setError(null)
            }}
            placeholder="e.g. T1"
            autoFocus
          />
        </FormField>

        <FormField label="Area" htmlFor="table-area" hint="Group tables by part of the room.">
          <Select id="table-area" value={areaId} onChange={(e) => setAreaId(e.target.value)} placeholder="No area">
            {areas.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="Seats" htmlFor="table-seats">
          <Input
            id="table-seats"
            type="number"
            min={1}
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
          />
        </FormField>

        <Row gap={2}>
          <Button variant="primary" onClick={submit} loading={create.isPending}>
            Add table
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </Row>
      </Stack>
    </Drawer>
  )
}

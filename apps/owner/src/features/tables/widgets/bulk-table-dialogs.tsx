import { useState } from 'react'
import { Button, ConfirmDialog, FormField, Modal, Row, Select, Stack, Text } from '@servd/ui'
import type { TableMenuGroup } from '../api/use-tables'
import type { OwnerArea } from '../types/tables'
import { MenuGroupChecklist } from './menu-group-checklist'

export type BulkDialog = 'groups' | 'area' | 'pause' | 'delete' | null

export interface BulkTableDialogsProps {
  dialog: BulkDialog
  /** How many tables the action will apply to (the whole "all matching" count when that's selected). */
  count: number
  areas: ReadonlyArray<OwnerArea>
  groups: ReadonlyArray<TableMenuGroup>
  busy: boolean
  onClose: () => void
  onPause: () => void
  onDelete: () => void
  onMoveToArea: (areaId: string | null) => void
  onSetMenuGroups: (ids: string[]) => void
}

const plural = (n: number) => `${n} table${n === 1 ? '' : 's'}`

/** The four bulk-action follow-ups on Tables & QR: menu-groups picker, move-to-area picker, pause confirm
 * and delete confirm. (Figma only frames the bar; these reuse the app's modal + confirm patterns.) */
export function BulkTableDialogs({
  dialog,
  count,
  areas,
  groups,
  busy,
  onClose,
  onPause,
  onDelete,
  onMoveToArea,
  onSetMenuGroups,
}: Readonly<BulkTableDialogsProps>) {
  const [areaId, setAreaId] = useState('')
  const [groupIds, setGroupIds] = useState<string[]>([])
  const n = count

  return (
    <>
      <ConfirmDialog
        open={dialog === 'pause'}
        title={`Pause ordering on ${plural(n)}?`}
        description="Guests who scan these tables’ QR codes will be asked to call a waiter instead of ordering. The QR codes stay valid."
        confirmLabel="Pause ordering"
        loading={busy}
        onConfirm={onPause}
        onCancel={onClose}
      />
      <ConfirmDialog
        open={dialog === 'delete'}
        title={`Delete ${plural(n)}?`}
        description={`This removes ${plural(n)} and ${n === 1 ? 'its QR code' : 'their QR codes'}. Printed QR codes stop working. This can’t be undone.`}
        confirmLabel={`Delete ${plural(n)}`}
        danger
        loading={busy}
        onConfirm={onDelete}
        onCancel={onClose}
      />
      <Modal open={dialog === 'area'} onClose={onClose} title={`Move ${plural(n)} to an area`}>
        <Stack gap={4}>
          <FormField label="Area" htmlFor="bulk-area">
            <Select id="bulk-area" value={areaId} onChange={(e) => setAreaId(e.target.value)}>
              <option value="">No area</option>
              {areas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </Select>
          </FormField>
          <Row gap={2} justify="end">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" loading={busy} onClick={() => onMoveToArea(areaId || null)}>
              Move tables
            </Button>
          </Row>
        </Stack>
      </Modal>
      <Modal open={dialog === 'groups'} onClose={onClose} title={`Menu groups for ${plural(n)}`}>
        <Stack gap={4}>
          <Text size="body-sm" tone="text-muted">
            Replaces the menu groups these tables show. Leave none ticked to show the full menu.
          </Text>
          <MenuGroupChecklist groups={[...groups]} selectedIds={groupIds} onChange={setGroupIds} />
          <Row gap={2} justify="end">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" loading={busy} onClick={() => onSetMenuGroups(groupIds)}>
              Apply to {plural(n)}
            </Button>
          </Row>
        </Stack>
      </Modal>
    </>
  )
}

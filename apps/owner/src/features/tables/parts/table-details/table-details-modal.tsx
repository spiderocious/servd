import { useEffect, useMemo, useState } from 'react'
import { Box, Button, Center, Spinner, Text, WideModal } from '@servd/ui'
import { X } from '@icons'
import { useBusinessProfile } from '../../../../app/shell/api/use-business'
import { usePendingTableSaves, useTable, useTableMenuGroups, useTableQr } from '../../api/use-tables'
import type { OwnerArea, OwnerTable } from '../../types/tables'
import { TableDetailsEditor } from './table-details-editor'

export interface TableDetailsModalProps {
  /** The table being edited. Changing it (the switcher) loads that table in place. */
  tableId: string
  tables: OwnerTable[]
  areas: OwnerArea[]
  onSwitch: (id: string) => void
  onClose: () => void
  /** Delete is owned by the screen (confirm + mutation); the modal closes first. */
  onDelete: (t: OwnerTable) => void
}

/**
 * The wide table-details modal (Figma 198:50072): opened by clicking a table's row. Loads the table (with its
 * menu groups), its QR link and the menu groups list, then hands off to the editor — which autosaves. A
 * full-screen two-tab page on phone.
 */
export function TableDetailsModal({ tableId, tables, areas, onSwitch, onClose, onDelete }: Readonly<TableDetailsModalProps>) {
  const tableQ = useTable(tableId)
  const qrQ = useTableQr(tableId)
  const groupsQ = useTableMenuGroups()
  const businessQ = useBusinessProfile()
  // The editor seeds an autosaving draft from the table ONCE, so don't mount it from a cached (possibly stale)
  // copy: wait for the first FRESH load of this table — and for any save still in flight (closing the modal
  // flushes a save; reopening before it lands would otherwise read the pre-save copy). Later refetches (after
  // our own saves) never unmount it.
  const pendingSaves = usePendingTableSaves()
  const [freshFor, setFreshFor] = useState<string | null>(null)
  useEffect(() => {
    if (tableQ.data && !tableQ.isFetching && pendingSaves === 0) setFreshFor(tableId)
  }, [tableQ.data, tableQ.isFetching, pendingSaves, tableId])
  const areaName = useMemo(() => new Map(areas.map((a) => [a.id, a.name])), [areas])
  const describe = (t: OwnerTable) => {
    const a = t.areaId ? areaName.get(t.areaId) : undefined
    return a ? `${t.label} · ${a}` : t.label
  }

  if (tableQ.data && freshFor === tableId) {
    return (
      <TableDetailsEditor
        key={tableQ.data.id}
        table={tableQ.data}
        qr={qrQ.data}
        tables={tables}
        groups={groupsQ.data ?? []}
        businessName={businessQ.data?.name ?? ''}
        describe={describe}
        onSwitch={onSwitch}
        onClose={onClose}
        onDelete={onDelete}
      />
    )
  }

  return (
    <WideModal
      open
      onClose={onClose}
      label="Table details"
      maxWidth={560}
      header={
        <Box px={6} pt={5}>
          <Button variant="ghost" iconOnly aria-label="Close" onClick={onClose}>
            <X size={20} aria-hidden="true" />
          </Button>
        </Box>
      }
    >
      <Center style={{ minHeight: 240 }}>
        {tableQ.isError ? (
          <Text tone="text-danger" role="alert">
            Couldn’t load this table. Close this and try again.
          </Text>
        ) : (
          <Spinner size="lg" />
        )}
      </Center>
    </WideModal>
  )
}

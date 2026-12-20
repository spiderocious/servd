import { useMemo, useState } from 'react'
import { ApiError, resolveError } from '@servd/core'
import { Box, Button, DataTable, Input, QueryState, Row, Spacer, Stack, Text, useBreakpoint, useToast } from '@servd/ui'
import type { DataTableColumn, MenuItem } from '@servd/ui'
import { Plus, Search, QrCode, Copy, Eye, EyeOff, Trash2, ExternalLink, Download, SlidersHorizontal } from '@icons'
import { useAreas, useBranches, useDeleteTable, useTables, useToggleTablePause } from './api/use-tables'
import { useMenuGroups } from '../menu-group/api/use-menu-group'
import type { OwnerArea, OwnerTable } from './types/tables'
import { MiniQr, TableLabelTile, TableStatusBadge } from './widgets/table-badges'
import { ViewQrDrawer } from './parts/view-qr-drawer'
import { NewTableDrawer } from './parts/new-table-drawer'

/**
 * Owner · Tables & QR.
 *
 * @figma-screen Owner · Tables & QR (all)
 * @figma-node   198:48838
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=198-48838
 * @figma-verified 2026-12-18 (ported 2026-12-19)
 * @route /owner/tables
 *
 * Composition root: the tables list (DataTable owns the row↔card switch), a search filter, the per-row
 * ⋮ actions (view QR, copy link, pause/resume, delete), the View-QR drawer and the New-table drawer.
 */
export function TablesScreen() {
  const { toast } = useToast()
  const [search, setSearch] = useState('')
  const [viewQrId, setViewQrId] = useState<string | null>(null)
  const [newOpen, setNewOpen] = useState(false)
  // Phone stacks the toolbar (search full-width, then the two actions split a row) — same as Menus.
  const isPhone = useBreakpoint() === 'base'

  const tablesQ = useTables()
  const areasQ = useAreas()
  const branchesQ = useBranches()
  const groupsQ = useMenuGroups()
  const togglePause = useToggleTablePause()
  const deleteTable = useDeleteTable()

  const tables = useMemo(() => tablesQ.data ?? [], [tablesQ.data])
  const areas = useMemo(() => areasQ.data ?? [], [areasQ.data])
  // The branch a new table is created under. Backend requires a valid branchId; resolve the default
  // branch, else the sole branch (every new business has exactly one, "Main"). A branch selector is
  // only warranted for multi-branch businesses — deferred until that exists.
  const defaultBranchId = useMemo(() => {
    const branches = branchesQ.data ?? []
    return (branches.find((b) => b.isDefault) ?? branches[0])?.id ?? ''
  }, [branchesQ.data])
  const areaName = useMemo(() => new Map(areas.map((a: OwnerArea) => [a.id, a.name])), [areas])
  const groupName = useMemo(
    () => new Map((groupsQ.data ?? []).map((g) => [g.id, g.name])),
    [groupsQ.data],
  )
  const groupsLabel = (t: OwnerTable) => {
    const names = (t.menuGroupIds ?? []).map((id) => groupName.get(id)).filter(Boolean) as string[]
    return names.length > 0 ? names.join(', ') : 'All menus'
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return tables
    return tables.filter(
      (t) => t.label.toLowerCase().includes(q) || (areaName.get(t.areaId ?? '') ?? '').toLowerCase().includes(q),
    )
  }, [tables, search, areaName])

  const viewQrTable = tables.find((t) => t.id === viewQrId) ?? null

  function errToast(err: unknown, fallback: string) {
    toast(err instanceof ApiError ? resolveError(err).message : fallback, 'error')
  }

  function copyLink(t: OwnerTable) {
    void navigator.clipboard?.writeText(t.qrUrl ?? '')
    toast('Table link copied', 'info')
  }

  const columns: DataTableColumn<OwnerTable>[] = [
    {
      key: 'table',
      header: 'Table',
      cardTitle: true,
      cell: (t) => (
        <Row gap={3} align="center">
          <TableLabelTile label={t.tag || t.label} />
          <Text size="base" weight="medium" truncate>
            {t.label}
          </Text>
        </Row>
      ),
    },
    {
      key: 'area',
      header: 'Area',
      width: '140px',
      cell: (t) => <Text size="base">{areaName.get(t.areaId ?? '') ?? '—'}</Text>,
    },
    { key: 'seats', header: 'Seats', width: '80px', cell: (t) => <Text size="base">{t.seats}</Text> },
    {
      key: 'qr',
      header: 'QR code',
      width: '200px',
      cell: (t) => (
        <Row gap={2} align="center">
          <MiniQr />
          <Text size="sm" tone="text-muted" truncate>
            {t.qrUrl ?? '—'}
          </Text>
        </Row>
      ),
    },
    {
      key: 'groups',
      header: 'Menu groups',
      width: '150px',
      cell: (t) => (
        <Text size="base" truncate>
          {groupsLabel(t)}
        </Text>
      ),
    },
    { key: 'status', header: 'Status', width: '110px', cell: (t) => <TableStatusBadge status={t.status} /> },
    { key: 'scans', header: 'Scans', width: '80px', cell: (t) => <Text size="base">{t.scansToday ?? '—'}</Text> },
    {
      key: 'view',
      header: '',
      width: '96px',
      align: 'end',
      cell: (t) => (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setViewQrId(t.id)
          }}
        >
          <Text size="sm" weight="medium" tone="text-link" truncate>
            View QR
          </Text>
        </button>
      ),
    },
  ]

  function rowActions(t: OwnerTable): MenuItem[] {
    const paused = t.status === 'paused'
    return [
      { label: 'View QR code', icon: <QrCode size={16} />, onSelect: () => setViewQrId(t.id) },
      { label: 'Copy table link', icon: <Copy size={16} />, onSelect: () => copyLink(t) },
      { label: 'Change menu groups', icon: <ExternalLink size={16} />, onSelect: () => setViewQrId(t.id) },
      {
        label: paused ? 'Resume ordering' : 'Pause ordering',
        icon: paused ? <Eye size={16} /> : <EyeOff size={16} />,
        onSelect: () =>
          togglePause.mutate(t, { onError: (e) => errToast(e, 'Could not update the table.') }),
      },
      {
        label: 'Delete table',
        icon: <Trash2 size={16} />,
        destructive: true,
        onSelect: () => {
          if (!window.confirm(`Delete “${t.label}”? This can’t be undone.`)) return
          deleteTable.mutate(t, {
            onSuccess: () => toast(`${t.label} deleted`, 'info'),
            onError: (e) => errToast(e, 'Could not delete the table.'),
          })
        },
      },
    ]
  }

  return (
    <Box
      style={{
        width: '100%',
        paddingInline: 'clamp(24px, 6vw, 96px)',
        paddingTop: 48,
        paddingBottom: 48,
      }}
    >
      <Stack gap={6}>
        <Row justify="between" align="start">
          <Stack gap={2}>
            <Text as="h1" size="display" weight="medium">
              Tables &amp; QR
            </Text>
            <Box maxW="md">
              <Text size="body-lg" tone="text-muted">
                Every table gets its own QR code. Guests scan it to order and pay from their seat.
              </Text>
            </Box>
          </Stack>
          <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setNewOpen(true)}>
            New table
          </Button>
        </Row>

        {(() => {
          const searchField = (
            <Box style={{ flex: 1, minWidth: 0 }}>
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tables or areas"
                leftElement={<Search size={16} />}
                aria-label="Search tables or areas"
              />
            </Box>
          )
          const filterBtn = (
            <Button variant="secondary" leftIcon={<SlidersHorizontal size={16} />}>
              Filter view
            </Button>
          )
          const downloadBtn = (
            <Button variant="secondary" leftIcon={<Download size={16} />}>
              Download all QR codes
            </Button>
          )
          return isPhone ? (
            <Stack gap={3}>
              {searchField}
              <Row gap={3} align="center">
                <Box style={{ flex: 1 }}>{filterBtn}</Box>
                <Box style={{ flex: 1 }}>{downloadBtn}</Box>
              </Row>
            </Stack>
          ) : (
            <Row gap={3} align="center">
              {searchField}
              <Spacer grow />
              {filterBtn}
              {downloadBtn}
            </Row>
          )
        })()}

        <QueryState
          query={tablesQ}
          skeleton={<DataTable columns={columns} rows={[]} rowKey={(t) => t.id} loading />}
        >
          {() => (
            <DataTable
              columns={columns}
              rows={filtered}
              rowKey={(t) => t.id}
              rowActions={rowActions}
              onRowClick={(t) => setViewQrId(t.id)}
              emptyState={
                <Text tone="text-muted" align="center">
                  No tables yet. Add your first table to generate a QR code.
                </Text>
              }
            />
          )}
        </QueryState>

        <Text size="sm" tone="text-muted">
          Paused tables keep their QR code. Guests who scan it are asked to call a waiter instead of
          ordering.
        </Text>
      </Stack>

      {viewQrTable ? <ViewQrDrawer table={viewQrTable} onClose={() => setViewQrId(null)} /> : null}
      {newOpen ? (
        <NewTableDrawer areas={areas} branchId={defaultBranchId} onClose={() => setNewOpen(false)} />
      ) : null}
    </Box>
  )
}

import { useMemo, useState } from 'react'
import { ApiError, resolveError } from '@servd/core'
import { Box, Button, DataTable, EmptyState, Input, QueryState, Row, Spacer, Stack, Text, useBreakpoint, useToast } from '@servd/ui'
import type { DataTableColumn, MenuItem } from '@servd/ui'
import { Plus, Search, QrCode, Copy, Eye, EyeOff, Trash2, ExternalLink, Download } from '@icons'
import { useAreas, useBranches, useDeleteTable, useTables, useToggleTablePause } from './api/use-tables'
import { TableFilterMenu } from './widgets/table-filter-menu'
import type { TableFilters } from './widgets/table-filter-menu'
import { useMenuGroups } from '../menu-group/api/use-menu-group'
import type { OwnerArea, OwnerTable } from './types/tables'
import { MiniQr, TableLabelTile, TableStatusBadge } from './widgets/table-badges'
import { NewTableSheet } from './parts/new-table-sheet'
import { TableQrSheet } from './parts/table-qr-sheet'
import { TableDetailsModal } from './parts/table-details/table-details-modal'
import type { NewTableResult } from './api/use-create-table-flow'
import { tableTag } from './helpers/table-tag'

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
 * ⋮ actions (view QR, copy link, pause/resume, delete), and the three overlays of note-2 #42: the 3-step
 * New-table sheet, the QR sheet (after creating / "View QR") and the wide table-details modal (row click).
 */
export function TablesScreen() {
  const { toast } = useToast()
  const [search, setSearch] = useState('')
  // Backend-supported status + area filter (note-2 #30), driven by the Filter-view popover.
  const [filters, setFilters] = useState<TableFilters>({ status: null, areaId: null })
  const [viewQrId, setViewQrId] = useState<string | null>(null)
  const [detailsId, setDetailsId] = useState<string | null>(null)
  // A table that was JUST created: the QR sheet opens on it with the "Table created" title.
  const [created, setCreated] = useState<{ result: NewTableResult; areaName: string | null } | null>(null)
  const [newOpen, setNewOpen] = useState(false)
  // Phone stacks the toolbar (search full-width, then the two actions split a row) — same as Menus.
  const isPhone = useBreakpoint() === 'base'

  const tablesQ = useTables(filters)
  const branchesQ = useBranches()
  const groupsQ = useMenuGroups()
  const togglePause = useToggleTablePause()
  const deleteTable = useDeleteTable()

  const tables = useMemo(() => tablesQ.data ?? [], [tablesQ.data])
  // The branch a new table is created under. Backend requires a valid branchId; resolve the default
  // branch, else the sole branch (every new business has exactly one, "Main"). A branch selector is
  // only warranted for multi-branch businesses — deferred until that exists.
  const defaultBranchId = useMemo(() => {
    const branches = branchesQ.data ?? []
    return (branches.find((b) => b.isDefault) ?? branches[0])?.id ?? ''
  }, [branchesQ.data])
  const areasQ = useAreas(defaultBranchId)
  const areas = useMemo(() => areasQ.data ?? [], [areasQ.data])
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
  const defaultBranchName = (branchesQ.data ?? []).find((b) => b.id === defaultBranchId)?.name ?? ''
  const areaNameOf = (t: OwnerTable) => (t.areaId ? areaName.get(t.areaId) ?? null : null)

  function errToast(err: unknown, fallback: string) {
    toast(err instanceof ApiError ? resolveError(err).message : fallback, 'error')
  }

  function confirmDelete(t: OwnerTable) {
    if (!window.confirm(`Delete “${t.label}”? This can’t be undone.`)) return
    deleteTable.mutate(t, {
      onSuccess: () => toast(`${t.label} deleted`, 'info'),
      onError: (e) => errToast(e, 'Could not delete the table.'),
    })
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
          <TableLabelTile
            label={t.tag || tableTag(t.label)}
            // Phone card: a QR glyph in the tile (co-founder, 21 Dec); desktop keeps the short tag ("T8").
            icon={isPhone ? <QrCode size={18} /> : undefined}
          />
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
      { label: 'Change menu groups', icon: <ExternalLink size={16} />, onSelect: () => setDetailsId(t.id) },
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
        onSelect: () => confirmDelete(t),
      },
    ]
  }

  return (
    <Box
      style={{
        // Phone drops this screen's own inset so the shell's single 16/32 gutter is the only padding
        // layer (note-2 #15, same as the dashboard #4). Desktop keeps the clamp inset.
        width: '100%',
        paddingInline: isPhone ? 0 : 'clamp(24px, 6vw, 96px)',
        paddingTop: isPhone ? 0 : 48,
        paddingBottom: isPhone ? 0 : 48,
      }}
    >
      <Stack gap={6}>
        {(() => {
          const newTableBtn = (
            <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setNewOpen(true)}>
              New table
            </Button>
          )
          const titleBlock = (
            <Stack gap={2}>
              <Text as="h1" size={isPhone ? '2xl' : 'display'} weight="medium">
                Tables &amp; QR
              </Text>
              <Box maxW="md">
                <Text size="body-lg" tone="text-muted">
                  Every table gets its own QR code. Guests scan it to order and pay from their seat.
                </Text>
              </Box>
            </Stack>
          )
          // note-2 #27: on mobile the New-table button drops UNDER the subtitle (its own row, left-
          // aligned, hugging its content); on desktop it sits top-right across from the title.
          return isPhone ? (
            <Stack gap={4} align="start">
              {titleBlock}
              {newTableBtn}
            </Stack>
          ) : (
            <Row justify="between" align="start">
              {titleBlock}
              {newTableBtn}
            </Row>
          )
        })()}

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
          const filterBtn = <TableFilterMenu value={filters} onChange={setFilters} areas={areas} />
          const downloadBtn = (
            <Button variant="secondary" leftIcon={<Download size={16} />}>
              Download all QR codes
            </Button>
          )
          return isPhone ? (
            <Stack gap={3}>
              {searchField}
              {/* note-2 #27: Filter view hugs its text+icon (min width); Download takes the rest. */}
              <Row gap={3} align="center">
                <Box style={{ flexShrink: 0 }}>{filterBtn}</Box>
                <Box style={{ flex: 1, minWidth: 0 }}>
                  <Button variant="secondary" leftIcon={<Download size={16} />} fullWidth>
                    Download all QR codes
                  </Button>
                </Box>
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
          // The "no tables yet" CTA only when the business GENUINELY has none — i.e. no status/area
          // filter is narrowing the list (note-2 #30). With a filter active, an empty result means
          // "none match", not "none exist", so fall through to the in-table message instead of the CTA.
          isEmpty={(rows) => rows.length === 0 && filters.status === null && filters.areaId === null}
          // Genuinely-no-tables-yet gets the full elevated empty state (icon + CTA), same pattern as
          // Orders and Menus — not a bare grey line (note-2 #24). The in-table `emptyState` below is a
          // different case: tables EXIST but the search/filter matched none.
          empty={
            <EmptyState
              icon={<QrCode size={24} />}
              title="No tables yet"
              message="Add your first table to generate a QR code guests can scan to order and pay from their seat."
              action={
                <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setNewOpen(true)}>
                  New table
                </Button>
              }
              minHeight={320}
            />
          }
        >
          {() => (
            <DataTable
              columns={columns}
              rows={filtered}
              rowKey={(t) => t.id}
              rowActions={rowActions}
              onRowClick={(t) => setDetailsId(t.id)}
              emptyState={
                <Text tone="text-muted" align="center">
                  No tables match your search or filters.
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

      {newOpen ? (
        <NewTableSheet
          areas={areas}
          branchId={defaultBranchId}
          branchName={defaultBranchName}
          onClose={() => setNewOpen(false)}
          onCreated={(result, areaName) => {
            setNewOpen(false)
            setCreated({ result, areaName })
          }}
        />
      ) : null}
      {created ? (
        <TableQrSheet
          table={created.result.table}
          areaName={created.areaName}
          title="Table created"
          onClose={() => setCreated(null)}
          onAddAnother={() => {
            setCreated(null)
            setNewOpen(true)
          }}
          onEdit={() => {
            setDetailsId(created.result.table.id)
            setCreated(null)
          }}
        />
      ) : null}
      {viewQrTable ? (
        <TableQrSheet
          table={viewQrTable}
          areaName={areaNameOf(viewQrTable)}
          title={viewQrTable.label}
          onClose={() => setViewQrId(null)}
          onAddAnother={() => {
            setViewQrId(null)
            setNewOpen(true)
          }}
          onEdit={() => {
            setDetailsId(viewQrTable.id)
            setViewQrId(null)
          }}
        />
      ) : null}
      {detailsId ? (
        <TableDetailsModal
          tableId={detailsId}
          tables={tables}
          areas={areas}
          onSwitch={setDetailsId}
          onClose={() => setDetailsId(null)}
          onDelete={confirmDelete}
        />
      ) : null}
    </Box>
  )
}

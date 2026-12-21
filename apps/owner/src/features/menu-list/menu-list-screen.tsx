import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError, ROUTES, resolveError } from '@servd/core'
import { useOpenMenuPreview } from '@servd/api'
import { Box, Button, DataTable, Input, QueryState, Row, Spacer, Stack, Switch, Text, useBreakpoint, useToast } from '@servd/ui'
import type { DataTableColumn, MenuItem } from '@servd/ui'
import { Plus, Search, Download, SlidersHorizontal, GripVertical, Eye } from '@icons'
import type { MenuGroup } from '../menu-group/types/menu'
import {
  useDeleteGroup,
  useGroupItemCounts,
  useMenuGroupsList,
  useToggleGroupLive,
} from './api/use-menu-list'
import { GroupThumb } from './widgets/group-thumb'
import { MenusEmptyState } from './widgets/menus-empty-state'

interface ScheduleWindow {
  days?: number[]
  start?: string
  end?: string
}

const DAY_ABBR = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/** "17:00" → "5pm", "11:00" → "11am", "09:30" → "9:30am". */
function clockLabel(hhmm: string): string {
  const [h = '0', m = '00'] = hhmm.split(':')
  const hour = Number(h)
  const suffix = hour >= 12 ? 'pm' : 'am'
  const h12 = hour % 12 === 0 ? 12 : hour % 12
  return m === '00' ? `${h12}${suffix}` : `${h12}:${m}${suffix}`
}

/** [1,2,3,4,5] → "Mon to Fri", [0,6] → "Sat and Sun", all seven → "Every day". */
function daysLabel(days: number[]): string {
  const set = new Set(days)
  if (set.size === 7) return 'Every day'
  const sorted = [...set].sort((a, b) => a - b)
  // Contiguous run → "X to Y"; otherwise "X and Y" (two) or comma list.
  const isRun = sorted.every((d, i) => i === 0 || d === (sorted[i - 1] ?? d) + 1)
  if (isRun && sorted.length > 2) {
    return `${DAY_ABBR[sorted[0] ?? 0]} to ${DAY_ABBR[sorted[sorted.length - 1] ?? 0]}`
  }
  if (sorted.length === 2) return `${DAY_ABBR[sorted[0] ?? 0]} and ${DAY_ABBR[sorted[1] ?? 0]}`
  return sorted.map((d) => DAY_ABBR[d] ?? '').join(', ')
}

/** Human "when it shows" from the JSON-encoded schedule array. Empty → "All day". */
function scheduleText(schedule: string): string {
  let parsed: ScheduleWindow[] = []
  try {
    const raw = JSON.parse(schedule || '[]')
    if (Array.isArray(raw)) parsed = raw as ScheduleWindow[]
  } catch {
    return 'All day'
  }
  if (parsed.length === 0) return 'All day'
  const w = parsed[0]
  if (!w) return 'All day'
  const days = Array.isArray(w.days) && w.days.length > 0 ? daysLabel(w.days) : 'Every day'
  const window = w.start && w.end ? ` · ${clockLabel(w.start)} to ${clockLabel(w.end)}` : ''
  return `${days}${window}`
}

/**
 * Owner · Menus — the list of menu groups.
 *
 * @figma-screen Owner · Menus (all menu groups)
 * @figma-node   2171:13940
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2171-13940
 * @figma-verified 2026-12-19
 * @route /owner/menu
 *
 * Composition root: the groups list (via TanStack Query), per-group dish/category counts, a search
 * filter, the Live toggle (optimistic), delete (optimistic + confirm), and the empty state.
 *
 * Figma note: the design shows a per-group "On N tables · areas" sub-line under the name and a thumbnail
 * image. The backend exposes neither table placement nor a group image, so the name cell carries just the
 * tinted thumb + name, and the real category/dish counts fill the "Categories" column. The drag handle is
 * presentational (re-ordering is a later phase — zOrder is stored but no reorder endpoint yet).
 */
export function MenuListScreen() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const preview = useOpenMenuPreview()
  const [search, setSearch] = useState('')
  // Phone stacks the toolbar: search on its own full-width row, then the two secondary actions split a
  // row below (they'd otherwise crush the search field to an icon at 375).
  const isPhone = useBreakpoint() === 'base'

  const groupsQ = useMenuGroupsList()
  const groups = useMemo(() => groupsQ.data ?? [], [groupsQ.data])
  const counts = useGroupItemCounts(groups.map((g) => g.id))

  const toggleLive = useToggleGroupLive()
  const deleteGroup = useDeleteGroup()

  const filtered = useMemo(
    () => groups.filter((g) => !search || g.name.toLowerCase().includes(search.toLowerCase())),
    [groups, search],
  )

  function errToast(err: unknown, fallback: string) {
    toast(err instanceof ApiError ? resolveError(err).message : fallback, 'error')
  }

  const openGroup = (g: MenuGroup) => navigate(ROUTES.OWNER.MENU_GROUP.absPath.replace(':groupId', g.id))
  const addMenu = () => navigate(ROUTES.OWNER.MENU_ADD.absPath)

  const columns: DataTableColumn<MenuGroup>[] = [
    {
      key: 'handle',
      header: '',
      width: '36px',
      cell: () => (
        <Box color="text-disabled">
          <GripVertical size={16} />
        </Box>
      ),
    },
    {
      key: 'name',
      header: 'Menu group',
      cardTitle: true,
      cell: (g) => (
        <Row gap={3} align="center">
          <GroupThumb color={g.color} />
          <Text size="body-lg" weight="medium" truncate>
            {g.name}
          </Text>
        </Row>
      ),
    },
    {
      key: 'categories',
      header: 'Categories',
      width: '220px',
      cell: (g) => {
        const c = counts[g.id] ?? { items: 0, categories: 0 }
        return (
          <Text size="sm">
            {c.categories} {c.categories === 1 ? 'category' : 'categories'} · {c.items}{' '}
            {c.items === 1 ? 'dish' : 'dishes'}
          </Text>
        )
      },
    },
    {
      key: 'when',
      header: 'When it shows',
      width: '240px',
      cell: (g) => <Text size="sm">{scheduleText(g.schedule)}</Text>,
    },
    {
      key: 'live',
      header: 'Live',
      width: '110px',
      cell: (g) => (
        <Switch
          checked={g.live}
          onCheckedChange={(live) => toggleLive.mutate({ group: g, live })}
          aria-label={`${g.live ? 'Unpublish' : 'Publish'} ${g.name}`}
        />
      ),
    },
    {
      key: 'open',
      header: '',
      width: '96px',
      align: 'end',
      cell: (g) => (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            openGroup(g)
          }}
        >
          <Text size="sm" weight="medium" tone="text-link" truncate>
            Open
          </Text>
        </button>
      ),
    },
  ]

  function rowActions(g: MenuGroup): MenuItem[] {
    return [
      { label: 'Open menu', onSelect: () => openGroup(g) },
      {
        label: 'Delete menu',
        destructive: true,
        onSelect: () => {
          if (!window.confirm(`Delete “${g.name}”? This can’t be undone.`)) return
          deleteGroup.mutate(g, {
            onSuccess: () => toast(`${g.name} deleted`, 'info'),
            onError: (e) => errToast(e, 'Could not delete the menu.'),
          })
        },
      },
    ]
  }

  const header = (
    <Row justify="between" align="center">
      <Text as="h1" size={isPhone ? '2xl' : 'display'} weight="medium">
        Menus
      </Text>
      <Row gap={2} align="center">
        <Button
          variant="secondary"
          leftIcon={<Eye size={16} />}
          loading={preview.isPending}
          onClick={() =>
            preview.open(undefined, {
              onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not open the guest preview.', 'error'),
            })
          }
        >
          {isPhone ? 'Preview' : 'Preview all menus'}
        </Button>
        <Button variant="primary" leftIcon={<Plus size={16} />} onClick={addMenu}>
          Add menu
        </Button>
      </Row>
    </Row>
  )

  return (
    <Box
      style={{
        // Phone drops this screen's own inset so the shell's single 16/32 gutter is the only padding
        // layer (note-2 #15, same as the dashboard #4). Desktop keeps the clamp inset.
        width: '100%',
        paddingInline: isPhone ? 0 : 'clamp(24px, 6vw, 96px)',
        paddingTop: isPhone ? 0 : 48,
        paddingBottom: isPhone ? 0 : 24,
      }}
    >
      <Stack gap={6}>
        {header}
        <QueryState
          query={groupsQ}
          skeleton={<DataTable columns={columns} rows={[]} rowKey={(g) => g.id} loading />}
          empty={<MenusEmptyState onAdd={addMenu} />}
        >
          {() => (
          <Stack gap={6}>
            <Box maxW="xl">
              <Text size="sm" tone="text-muted">
                Each menu group holds its own dishes, categories, variations and add-ons. Open one to
                see everything in it, or add it to tables in Tables &amp; QR.
              </Text>
            </Box>

            {(() => {
              const searchField = (
                <Box style={{ flex: 1, minWidth: 0 }}>
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search menu groups or dishes"
                    leftElement={<Search size={16} />}
                    aria-label="Search menu groups or dishes"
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
                  Download
                </Button>
              )
              return isPhone ? (
                // Phone: search gets its own full-width row; the two actions split the row below.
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

            <Stack gap={4}>
              <DataTable
                columns={columns}
                rows={filtered}
                rowKey={(g) => g.id}
                rowActions={rowActions}
                onRowClick={openGroup}
                emptyState={<Text tone="text-muted" align="center">No menus match your search.</Text>}
              />
              <Text size="body-sm" tone="text-muted">
                When two groups overlap on a table, guests see both. Drag the handle to set which comes
                first.
              </Text>
            </Stack>
          </Stack>
          )}
        </QueryState>
      </Stack>
    </Box>
  )
}

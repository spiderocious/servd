import { useMemo, useState } from 'react'
import { Badge, Button, DataTable, Pagination, Row, Stack, Text, Thumbnail } from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { BowlLine } from '@icons'
import type { MenuCategory, MenuItemView } from '../types/menu'

const ROWS_OPTIONS = [10, 20, 50] as const

/** A category display row with counts derived from the items that reference it. */
interface CategoryRow {
  id: string
  name: string
  dishes: number
  available: number
  visible: boolean
  position: number | null
}

function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return `${n}${s[(v - 20) % 10] ?? s[v] ?? s[0]}`
}

/** Derive category rows (with dish/available counts + guest-menu position) from the raw lists. */
export function deriveCategoryRows(categories: MenuCategory[], items: MenuItemView[]): CategoryRow[] {
  let pos = 0
  return categories.map((c) => {
    const inCat = items.filter((i) => i.categoryId === c.id)
    const available = inCat.filter((i) => i.status === 'available').length
    const position = c.visible ? ++pos : null
    return { id: c.id, name: c.name, dishes: inCat.length, available, visible: c.visible, position }
  })
}

/**
 * The "Categories" table. The backend has no PATCH/DELETE for a category (only create), so this is
 * read-only except "Add a dish" — renaming/hiding/reordering are flagged as unavailable via a
 * `Banner`. Ported from `CategoriesTable` (`owner-menu-group-screen.tsx:908`).
 */
export function CategoriesTable({
  rows,
  onAddDish,
}: {
  rows: CategoryRow[]
  onAddDish: (category: CategoryRow) => void
}) {
  const [rowsPerPage, setRowsPerPage] = useState<number>(ROWS_OPTIONS[0])
  const [page, setPage] = useState(1)

  const pages = Math.max(1, Math.ceil(rows.length / rowsPerPage))
  const safePage = Math.min(page, pages)
  const pageRows = useMemo(
    () => rows.slice((safePage - 1) * rowsPerPage, safePage * rowsPerPage),
    [rows, safePage, rowsPerPage],
  )

  const columns: DataTableColumn<CategoryRow>[] = [
    {
      key: 'category',
      header: 'Category',
      cardTitle: true,
      cell: (c) => (
        <Row gap={3} align="center">
          <Thumbnail placeholder={<BowlLine size={18} />} />
          <Stack gap={1}>
            <Text size="base" weight="medium" truncate>
              {c.name}
            </Text>
            <Text size="sm" tone="text-muted" truncate>
              {c.position ? `Shown ${ordinal(c.position)} on the guest menu` : 'Hidden from guests'}
            </Text>
          </Stack>
        </Row>
      ),
    },
    {
      key: 'dishes',
      header: 'Dishes',
      width: '120px',
      cell: (c) => (
        <Text size="base">
          {c.dishes} {c.dishes === 1 ? 'dish' : 'dishes'}
        </Text>
      ),
    },
    {
      key: 'available',
      header: 'Available now',
      width: '180px',
      cell: (c) => {
        const soldOut = c.dishes - c.available
        return (
          <Row gap={2} align="center">
            <Text size="base">
              {c.available} of {c.dishes}
            </Text>
            {soldOut > 0 ? <Badge variant="negative">{soldOut} sold out</Badge> : null}
          </Row>
        )
      },
    },
    {
      key: 'visible',
      header: 'Shown on menu',
      width: '150px',
      cell: (c) => <Badge variant={c.visible ? 'positive' : 'default'}>{c.visible ? 'Visible' : 'Hidden'}</Badge>,
    },
    {
      key: 'actions',
      header: '',
      align: 'end',
      cell: (c) => (
        <Button variant="ghost" size="sm" onClick={() => onAddDish(c)}>
          Add a dish
        </Button>
      ),
    },
  ]

  return (
    <Stack gap={4}>
      <DataTable
        columns={columns}
        rows={pageRows}
        rowKey={(c) => c.id}
        emptyState={<Text tone="text-muted" align="center">No categories yet.</Text>}
        pagination={
          <Pagination
            page={safePage}
            pages={pages}
            onPage={setPage}
            total={rows.length}
            noun={['category', 'categories']}
            rows={rowsPerPage}
            onRows={(r) => {
              setRowsPerPage(r)
              setPage(1)
            }}
            rowsOptions={ROWS_OPTIONS}
          />
        }
      />
    </Stack>
  )
}

import { useMemo, useState } from 'react'
import { formatMoney } from '@servd/core'
import { DataTable, Pagination, Row, Stack, Text, Thumbnail } from '@servd/ui'
import type { DataTableColumn, MenuItem } from '@servd/ui'
import { BowlLine, Pencil, Copy, Eye, EyeOff, GripVertical, Trash2 } from '@icons'
import type { MenuCategory, MenuItemView } from '../types/menu'
import { DishStatusBadge } from '../widgets/dish-status-badge'

const ROWS_OPTIONS = [10, 20, 50] as const

/** A display row: a MenuItemView plus its resolved category name and derived labels. */
interface DishRow {
  item: MenuItemView
  categoryName: string
  variations: string
  price: string
  prep: string
}

function priceLabel(item: MenuItemView): string {
  if (item.basePrice) return formatMoney(item.basePrice)
  if (item.variationSetId) return 'Has variations'
  return '—'
}

function toRow(item: MenuItemView, categoryName: string): DishRow {
  return {
    item,
    categoryName,
    variations: item.variationSetId ? 'Has variations' : '—',
    price: priceLabel(item),
    prep: item.prepMinutes ? `${item.prepMinutes} mins` : '—',
  }
}

interface AllItemsTableProps {
  items: MenuItemView[]
  categories: MenuCategory[]
  onEdit: (item: MenuItemView) => void
  onToggleStatus: (item: MenuItemView, status: MenuItemView['status']) => void
  onDuplicate: (item: MenuItemView) => void
  onDelete: (item: MenuItemView) => void
  onMoveCategory: (item: MenuItemView, categoryId: string) => void
}

/**
 * The "All items" dishes table. `DataTable` owns the row↔card responsive switch, the select-all
 * checkbox column, and the per-row ⋮ menu (via `rowActions`); this part supplies the columns, the
 * selection state, and the pagination footer. Ported from `AllItemsTable`
 * (`owner-menu-group-screen.tsx:746`) — every hand-rolled cell/pill/popover → library components.
 */
export function AllItemsTable({
  items,
  categories,
  onEdit,
  onToggleStatus,
  onDuplicate,
  onDelete,
  onMoveCategory,
}: AllItemsTableProps) {
  const categoryName = useMemo(() => new Map(categories.map((c) => [c.id, c.name])), [categories])
  const rows = useMemo(
    () => items.map((it) => toRow(it, categoryName.get(it.categoryId) ?? 'Uncategorized')),
    [items, categoryName],
  )

  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [rowsPerPage, setRowsPerPage] = useState<number>(ROWS_OPTIONS[0])
  const [page, setPage] = useState(1)

  const pages = Math.max(1, Math.ceil(rows.length / rowsPerPage))
  const safePage = Math.min(page, pages)
  const pageRows = rows.slice((safePage - 1) * rowsPerPage, safePage * rowsPerPage)

  const columns: DataTableColumn<DishRow>[] = [
    {
      key: 'item',
      header: 'Item',
      cardTitle: true,
      cell: (r) => (
        <Row gap={3} align="center">
          <Thumbnail src={r.item.photoUrl} alt={r.item.name} placeholder={<BowlLine size={18} />} />
          <Stack gap={1}>
            <Text size="base" weight="medium" truncate>
              {r.item.name}
            </Text>
            {r.item.tag ? (
              <Text size="sm" tone="text-muted" truncate>
                {r.item.tag}
              </Text>
            ) : null}
          </Stack>
        </Row>
      ),
    },
    { key: 'category', header: 'Category', width: '132px', cell: (r) => <CellText>{r.categoryName}</CellText> },
    { key: 'variations', header: 'Variations', width: '132px', cell: (r) => <CellText>{r.variations}</CellText> },
    { key: 'price', header: 'Price', width: '132px', cell: (r) => <CellText>{r.price}</CellText> },
    { key: 'prep', header: 'Prep time', width: '108px', cell: (r) => <CellText>{r.prep}</CellText> },
    { key: 'status', header: 'Status', width: '128px', cell: (r) => <DishStatusBadge status={r.item.status} /> },
  ]

  function rowActions(r: DishRow): MenuItem[] {
    const d = r.item
    const soldOut = d.status === 'sold_out'
    const hidden = d.status === 'hidden'
    return [
      { label: 'Edit dish', icon: <Pencil size={16} />, onSelect: () => onEdit(d) },
      { label: 'Duplicate', icon: <Copy size={16} />, onSelect: () => onDuplicate(d) },
      {
        label: soldOut ? 'Mark as available' : 'Mark as sold out',
        icon: <GripVertical size={16} />,
        onSelect: () => onToggleStatus(d, soldOut ? 'available' : 'sold_out'),
      },
      {
        label: hidden ? 'Show on guest menu' : 'Hide from guest menu',
        icon: hidden ? <Eye size={16} /> : <EyeOff size={16} />,
        onSelect: () => onToggleStatus(d, hidden ? 'available' : 'hidden'),
      },
      ...categories.map((c) => ({
        label: `Move to ${c.name}`,
        onSelect: () => onMoveCategory(d, c.id),
        disabled: c.id === d.categoryId,
      })),
      { label: 'Delete dish', icon: <Trash2 size={16} />, destructive: true, onSelect: () => onDelete(d) },
    ]
  }

  return (
    <DataTable
      columns={columns}
      rows={pageRows}
      rowKey={(r) => r.item.id}
      selectable
      selectedKeys={selected}
      onSelectionChange={setSelected}
      rowActions={rowActions}
      onRowClick={(r) => onEdit(r.item)}
      emptyState={
        <Text tone="text-muted" align="center">
          No dishes match this view. Clear the filter or add dishes.
        </Text>
      }
      pagination={
        <Pagination
          page={safePage}
          pages={pages}
          onPage={setPage}
          total={rows.length}
          noun={['item', 'items']}
          rows={rowsPerPage}
          onRows={(r) => {
            setRowsPerPage(r)
            setPage(1)
          }}
          rowsOptions={ROWS_OPTIONS}
        />
      }
    />
  )
}

function CellText({ children }: { children: React.ReactNode }) {
  return (
    <Text size="base" truncate>
      {children}
    </Text>
  )
}

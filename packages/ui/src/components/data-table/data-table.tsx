import { useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { Menu } from '../menu/menu'
import type { MenuItem } from '../menu/menu'
import { Skeleton } from '../skeleton'
import { useIsMobile } from '../../primitives/layout/responsive/responsive'

export interface DataTableColumn<Row> {
  /** Stable key — also the column header's React key. */
  key: string
  /** Header label. */
  header: ReactNode
  /** Cell renderer for a row. */
  cell: (row: Row) => ReactNode
  /** Optional fixed width (e.g. `'120px'`, `'20%'`). */
  width?: string
  /** Text alignment. Default `start`. */
  align?: 'start' | 'center' | 'end'
  /** On the card layout, use this cell as the card title (first column by default). */
  cardTitle?: boolean
}

export interface DataTableProps<Row> {
  /** Column config, generic over the row type. */
  columns: DataTableColumn<Row>[]
  /** The rows. */
  rows: Row[]
  /** Stable row key. */
  rowKey: (row: Row) => string
  /** Per-row overflow actions → the upgraded `Menu` (fixed-positioned so it escapes table overflow). */
  rowActions?: (row: Row) => MenuItem[]
  /** Enable row selection (checkbox column + header select-all). */
  selectable?: boolean
  /** Controlled selected row keys. */
  selectedKeys?: ReadonlySet<string>
  onSelectionChange?: (keys: Set<string>) => void
  /** Row click handler (ignored on the checkbox / actions cells). */
  onRowClick?: (row: Row) => void
  /** The pagination footer — compose `<Pagination/>` here. */
  pagination?: ReactNode
  /** Shown when `rows` is empty. */
  emptyState?: ReactNode
  /** When true, render shape-matched skeleton rows (in whichever layout is active) instead of `rows`,
   * so a loading table reads as a table and the page doesn't jump when data arrives. Pair with
   * `QueryState`'s `skeleton` slot or a hook's `isPending`. */
  loading?: boolean
  /** How many skeleton rows to show while `loading`. Default 5. */
  loadingRows?: number
  /** Accessible name for the table. */
  label?: string
  /** Row density. `compact` tightens the vertical cell padding for dense log-style tables (e.g. the
   * audit log). Default `default`. */
  density?: 'default' | 'compact'
  className?: string
}

const alignClass = { start: 'text-left', center: 'text-center', end: 'text-right' } as const
const cellPadY = { default: 'py-[12px]', compact: 'py-[6px]' } as const

/**
 * DataTable — the generic data grid the library lacked (RFC #6 §2.2). Columns as a config array,
 * generic over the row type; optional row selection; a per-row `⋮` menu wired to the upgraded `Menu`
 * (`positioning="fixed"`); and a pagination slot. **It owns the `rows ↔ cards` responsive switch**: at
 * `md`+ it renders a real table; below `md` each row becomes a card, so every list screen gets the
 * switch once (the extraction's strongest responsive finding). Seen on 5 screens (menu-group, tables,
 * report-ui, reports, audit-tab). `ComparePlansTable` is a separate fixed table — not folded in here.
 */
export function DataTable<Row>({
  columns,
  rows,
  rowKey,
  rowActions,
  selectable = false,
  selectedKeys,
  onSelectionChange,
  onRowClick,
  pagination,
  emptyState,
  loading = false,
  loadingRows = 5,
  label,
  density = 'default',
  className,
}: Readonly<DataTableProps<Row>>) {
  const isMobile = useIsMobile()
  const padY = cellPadY[density]
  const [internalSel, setInternalSel] = useState<Set<string>>(new Set())
  const selected = selectedKeys ?? internalSel

  const setSelected = (next: Set<string>) => {
    onSelectionChange?.(next)
    if (selectedKeys === undefined) setInternalSel(next)
  }

  const toggle = (key: string) => {
    const next = new Set(selected)
    if (next.has(key)) next.delete(key)
    else next.add(key)
    setSelected(next)
  }

  const allKeys = rows.map(rowKey)
  const allSelected = allKeys.length > 0 && allKeys.every((k) => selected.has(k))
  const toggleAll = () => setSelected(allSelected ? new Set() : new Set(allKeys))

  if (rows.length === 0 && emptyState) {
    return <div className={cn('w-full', className)}>{emptyState}</div>
  }

  const cardTitleCol = columns.find((c) => c.cardTitle) ?? columns[0]

  // ── Loading: shape-matched skeleton rows in the active layout, so a loading table reads as a table
  // (not a spinner) and the page doesn't jump when data lands. Owns the same row↔card switch. ──
  if (loading) {
    const placeholders = Array.from({ length: Math.max(1, loadingRows) })
    if (isMobile) {
      return (
        <div className={cn('flex w-full flex-col gap-[12px]', className)} aria-busy="true">
          {placeholders.map((_, i) => (
            <div key={i} className="flex flex-col gap-[8px] rounded-[12px] border border-border bg-panel p-[16px]">
              <Skeleton height={16} width="45%" />
              <div className="flex flex-col gap-[6px]">
                {columns.filter((c) => c !== cardTitleCol).map((col) => (
                  <div key={col.key} className="flex items-center justify-between gap-[12px]">
                    <Skeleton height={12} width="30%" />
                    <Skeleton height={12} width="25%" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )
    }
    return (
      <div className={cn('w-full', className)} aria-busy="true">
        <table className="w-full border-collapse text-sm" aria-label={label}>
          <thead>
            <tr className="border-b border-border text-text-muted">
              {selectable && <th className="w-[40px] px-[12px] py-[10px]" />}
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={col.width ? { width: col.width } : undefined}
                  className={cn('whitespace-nowrap px-[12px] py-[10px] font-medium', alignClass[col.align ?? 'start'])}
                >
                  {col.header}
                </th>
              ))}
              {rowActions && <th className="w-[48px] px-[12px] py-[10px]" aria-label="Actions" />}
            </tr>
          </thead>
          <tbody>
            {placeholders.map((_, i) => (
              <tr key={i} className="border-b border-border">
                {selectable && (
                  <td className={cn('px-[12px]', padY)}>
                    <Skeleton height={16} width={16} />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className={cn('px-[12px]', padY, alignClass[col.align ?? 'start'])}>
                    <Skeleton height={12} width={col.align === 'end' ? '40%' : '70%'} className={col.align === 'end' ? 'ml-auto' : undefined} />
                  </td>
                ))}
                {rowActions && <td className={cn('px-[12px]', padY)} />}
              </tr>
            ))}
          </tbody>
        </table>
        {pagination}
      </div>
    )
  }

  // ── Card layout (narrow): one card per row, label/value pairs. Owns the row↔card switch. ──
  if (isMobile) {
    return (
      <div className={cn('flex w-full flex-col gap-[12px]', className)}>
        {rows.map((row) => {
          const key = rowKey(row)
          return (
            <div
              key={key}
              className={cn(
                'flex flex-col gap-[8px] rounded-[12px] border border-border bg-panel p-[16px]',
                onRowClick && 'cursor-pointer',
              )}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              <div className="flex items-start justify-between gap-[12px]">
                <div className="flex min-w-0 flex-1 items-center gap-[10px]">
                  {selectable && (
                    <input
                      type="checkbox"
                      checked={selected.has(key)}
                      onChange={() => toggle(key)}
                      onClick={(e) => e.stopPropagation()}
                      aria-label="Select row"
                      className="size-[16px] shrink-0 accent-[var(--color-brand-primary)]"
                    />
                  )}
                  {cardTitleCol && (
                    // Long titles must stay inside the card: every box in the title may shrink (flex items
                    // default to min-width:auto, which lets a long name push past the card edge and under
                    // the ⋮), and text the cell marks `truncate` wraps to 2 lines here instead — a phone
                    // card has room for the full name, a table row doesn't.
                    <div className="min-w-0 flex-1 text-sm font-medium text-text [&_*]:min-w-0 [&_.truncate]:line-clamp-2 [&_.truncate]:whitespace-normal [&_.truncate]:break-words">
                      {cardTitleCol.cell(row)}
                    </div>
                  )}
                </div>
                {rowActions && (
                  // Card layout: the whole card is the row-click target, so the ⋮ (and the portalled menu,
                  // whose clicks bubble through React's tree) must not also open the row.
                  <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
                    <RowMenu items={rowActions(row)} />
                  </div>
                )}
              </div>
              <dl className="flex flex-col gap-[4px]">
                {columns
                  .filter((c) => c !== cardTitleCol)
                  .map((col) => (
                    <div key={col.key} className="flex items-center justify-between gap-[12px] text-sm">
                      <dt className="text-text-muted">{col.header}</dt>
                      <dd className="min-w-0 text-text">{col.cell(row)}</dd>
                    </div>
                  ))}
              </dl>
            </div>
          )
        })}
        {pagination}
      </div>
    )
  }

  // ── Table layout (md+). ──
  return (
    <div className={cn('w-full', className)}>
      <table className="w-full border-collapse text-sm" aria-label={label}>
        <thead>
          <tr className="border-b border-border text-text-muted">
            {selectable && (
              <th className="w-[40px] px-[12px] py-[10px] text-left">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleAll}
                  aria-label="Select all rows"
                  className="size-[16px] accent-[var(--color-brand-primary)]"
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                style={col.width ? { width: col.width } : undefined}
                className={cn('whitespace-nowrap px-[12px] py-[10px] font-medium', alignClass[col.align ?? 'start'])}
              >
                {col.header}
              </th>
            ))}
            {rowActions && <th className="w-[48px] px-[12px] py-[10px]" aria-label="Actions" />}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const key = rowKey(row)
            return (
              <tr
                key={key}
                className={cn(
                  'border-b border-border transition-colors hover:bg-page',
                  onRowClick && 'cursor-pointer',
                  selected.has(key) && 'bg-brand-muted',
                )}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {selectable && (
                  <td className={cn('px-[12px]', padY)}>
                    <input
                      type="checkbox"
                      checked={selected.has(key)}
                      onChange={() => toggle(key)}
                      onClick={(e) => e.stopPropagation()}
                      aria-label="Select row"
                      className="size-[16px] accent-[var(--color-brand-primary)]"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn('px-[12px] text-text', padY, alignClass[col.align ?? 'start'])}
                  >
                    {col.cell(row)}
                  </td>
                ))}
                {rowActions && (
                  <td className={cn('px-[12px] text-right', padY)} onClick={(e) => e.stopPropagation()}>
                    <RowMenu items={rowActions(row)} />
                  </td>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
      {pagination}
    </div>
  )
}

/** Per-row `⋮` trigger + fixed-positioned Menu, so it escapes the table's overflow. */
function RowMenu({ items }: Readonly<{ items: MenuItem[] }>) {
  const [open, setOpen] = useState(false)
  return (
    <Menu open={open} onClose={() => setOpen(false)} items={items} align="end" positioning="fixed" label="Row actions">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Row actions"
        onClick={() => setOpen((v) => !v)}
        className="rounded-[8px] px-[6px] py-[2px] text-text-muted transition-colors hover:bg-page hover:text-text"
      >
        ⋮
      </button>
    </Menu>
  )
}

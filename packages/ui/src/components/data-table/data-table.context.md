---
name: DataTable
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.3.0
props:
  - { name: columns, type: "DataTableColumn<Row>[]", default: undefined }
  - { name: rows, type: "Row[]", default: undefined }
  - { name: rowKey, type: "(row: Row) => string", default: undefined }
  - { name: rowActions, type: "(row: Row) => MenuItem[]", default: undefined }
  - { name: selectable, type: boolean, default: "false" }
  - { name: selectedKeys, type: "ReadonlySet<string>", default: undefined }
  - { name: onSelectionChange, type: "(keys: Set<string>) => void", default: undefined }
  - { name: onRowClick, type: "(row: Row) => void", default: undefined }
  - { name: pagination, type: ReactNode, default: undefined }
  - { name: emptyState, type: ReactNode, default: undefined }
  - { name: loading, type: boolean, default: "false" }
  - { name: loadingRows, type: number, default: "5" }
  - { name: label, type: string, default: undefined }
  - { name: density, type: "'default' | 'compact'", default: "'default'" }
  - { name: className, type: string, default: undefined }
states: [table, "cards (narrow)", "row selected", "row menu open", loading, empty, "compact density"]
depends_on: [Menu, Pagination, Responsive]
tokens:
  - --color-page-bg
  - --color-panel-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --color-brand-primary
  - --color-brand-primary-muted
---

## What it is

The generic data grid the library lacked (RFC #6 §2.2): columns as a config array (generic over the row
type), optional row selection, a per-row `⋮` menu, and a pagination slot. **It owns the `rows ↔ cards`
responsive switch** — at `md`+ a real `<table>`; below `md` each row becomes a label/value card — so
every list screen gets the switch once (the extraction's strongest responsive finding). Seen on 5
screens: menu-group, tables, report-ui, reports, audit-tab.

`ComparePlansTable` is a **separate** fixed marketing table and is NOT folded in — this is the generic
grid, that is a bespoke one.

## When to use / not use

- **Use** for any list/grid of records with columns: menu groups, tables, reports rows, audit log.
- **Do not** use for `ComparePlansTable` (fixed), for a simple vertical list of items (use `ListRow` or a
  `Stack`), or for a kanban board (that's `Board`). Row-specific rich card layouts beyond the generic
  card (e.g. a mobile `MobileTableCard`) stay app-local if they diverge from the label/value default.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `columns` | `DataTableColumn<Row>[]` | — | `{ key, header, cell, width?, align?, cardTitle? }`. `cardTitle` picks the card-layout title (else first column). |
| `rows` | `Row[]` | — | The data. |
| `rowKey` | `(row) => string` | — | Stable key. |
| `rowActions` | `(row) => MenuItem[]` | — | Per-row `⋮` menu (fixed-positioned `Menu`). Omit for no actions column. |
| `selectable` | `boolean` | `false` | Checkbox column + header select-all. |
| `selectedKeys` / `onSelectionChange` | `Set` / `(keys)=>void` | — | Controlled selection; omit for uncontrolled. |
| `onRowClick` | `(row) => void` | — | Row click (checkbox/actions cells stop propagation). |
| `pagination` | `ReactNode` | — | Compose `<Pagination/>` here. |
| `density` | `'default' \| 'compact'` | `'default'` | `compact` tightens vertical cell padding for dense log-style tables (e.g. the audit log). |
| `emptyState` | `ReactNode` | — | Shown when `rows` is empty. |
| `loading` | `boolean` | `false` | Renders shape-matched skeleton rows **in the active layout** (table rows at `md`+, cards below) instead of `rows`, so a loading table still reads as a table and the page doesn't jump when data lands. Pair with `QueryState`'s `skeleton` slot. |
| `loadingRows` | `number` | `5` | How many skeleton rows to show while `loading`. |

## Behavior

- **Loading (shape-matched):** `loading` short-circuits to `loadingRows` skeleton rows that reuse the real
  column structure and honor the same `useIsMobile()` row↔card switch — a loading table is a table, a loading
  list is cards. Prefer this over a spinner; it's what `QueryState skeleton={<DataTable … loading/>}` passes.

- **Responsive (owned here):** `useIsMobile()` switches table ↔ cards at `md`. On cards, the `cardTitle`
  column (or first) is the heading; the rest render as label/value rows; row actions stay in the card header.
  The heading never leaves the card or covers the `⋮`: everything in it may shrink, the `⋮` keeps its width,
  and text the cell marks `truncate` (one line + … in the table) wraps to **2 lines** on the card instead.
- **Selection:** header checkbox toggles all; selected rows get the brand-muted background; checkbox and
  actions cells `stopPropagation` so they don't trigger `onRowClick`.
- **Row menu:** the `⋮` opens the upgraded `Menu` with `positioning="fixed"`, so it escapes the table's
  overflow clipping and flips/closes-on-scroll.
- Generic over `Row` — no `any`; `cell`/`rowKey`/`rowActions` are all typed against the row.

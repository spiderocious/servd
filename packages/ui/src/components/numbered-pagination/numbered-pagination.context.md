---
name: NumberedPagination
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.5.0
props:
  - { name: page, type: number, default: undefined }
  - { name: pages, type: number, default: undefined }
  - { name: onPage, type: "(page: number) => void", default: undefined }
  - { name: summary, type: string, default: undefined }
  - { name: compact, type: boolean, default: "false" }
  - { name: rows, type: number, default: undefined }
  - { name: onRows, type: "(rows: number) => void", default: undefined }
  - { name: rowsOptions, type: "number[]", default: "[10, 25, 50]" }
  - { name: arrows, type: boolean, default: "false" }
  - { name: rowsLabel, type: string, default: undefined }
  - { name: className, type: string, default: undefined }
states: [default, "first page (Previous disabled)", "last page (Next disabled)", compact, "rows menu open"]
depends_on: [Menu]
tokens:
  - --color-text
  - --color-text-muted
  - --color-brand
---

## What it is

A list footer with a left summary ("Showing 8 of 412 sales"), an optional rows-per-page menu and
`‹ Previous  1 2 3 … 52  Next ›` numbered navigation. Used by the Finance sales history (C-03) and the Tables
list (C-02). Presentational — the consumer owns `page`/`rows` and does the server paging.

## When to use / not use

- **Use** under a server-paged list that needs jump-to-page. **Not** for infinite scroll, and not inside
  `DataTable`'s own pagination slot (that is `Pagination`).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `page` / `pages` | `number` | — | 1-based current page / total pages. |
| `onPage` | `(page) => void` | — | Previous, Next and numbered links. |
| `summary` | `string` | — | Left text, formatted by the consumer. |
| `compact` | `boolean` | `false` | Phone: Previous / Next only. |
| `rows`, `onRows`, `rowsOptions` | — | `[10,25,50]` | Optional rows-per-page menu. |

## Behavior

- Page window: all pages when ≤ 7, else `1 … current±1 … last`.
- Previous disables on page 1, Next on the last page; the current page has `aria-current="page"`.

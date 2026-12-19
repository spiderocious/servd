---
name: Pagination
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.3.0
props:
  - { name: page, type: number, default: undefined }
  - { name: pages, type: number, default: undefined }
  - { name: onPage, type: "(page: number) => void", default: undefined }
  - { name: total, type: number, default: undefined }
  - { name: noun, type: "[string, string]", default: undefined }
  - { name: rows, type: number, default: undefined }
  - { name: onRows, type: "(rows: number) => void", default: undefined }
  - { name: rowsOptions, type: "number[]", default: "[10, 20, 50, 100]" }
  - { name: className, type: string, default: undefined }
states: [default, "first page (prev disabled)", "last page (next disabled)", "rows menu open"]
depends_on: [Menu]
tokens:
  - --color-text-primary
  - --color-text-muted
---

## What it is

A list-footer pager: `« ‹ page / pages › »` navigation, a `{total} {noun}` count, and a rows-per-page
selector. Built from the real footer in `owner-menu-group-screen.tsx:622`. `DataTable` composes it in
its pagination slot; it is also usable standalone under any paged list.

## When to use / not use

- **Use** under a `DataTable` or any paged list where the consumer owns page/rows state (server- or
  client-paged — Pagination is presentational).
- **Do not** use for infinite scroll or a "load more" button. Do not use it to hold data-fetching logic;
  it emits `onPage`/`onRows` and the consumer fetches.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `page` | `number` | — | 1-based current page. |
| `pages` | `number` | — | Total pages; first/prev disabled at 1, next/last disabled at `pages`. |
| `onPage` | `(page) => void` | — | Navigation callback. |
| `total` | `number` | — | Item count for the `{total} {noun}` label. |
| `noun` | `[string, string]` | — | `[singular, plural]`, e.g. `['table', 'tables']`. |
| `rows` | `number` | — | Current rows-per-page. |
| `onRows` | `(rows) => void` | — | Rows-per-page change callback. |
| `rowsOptions` | `number[]` | `[10,20,50,100]` | Options in the rows menu. |

## Behavior

- First/Previous disable at page 1; Next/Last disable at the last page (`aria-label` + `opacity-40`).
- The rows-per-page dropdown is a `Menu` with `positioning="fixed"` so it escapes the table's overflow
  clipping and flips/closes-on-scroll like every other fixed menu.
- Presentational: it reflects `page`/`rows` and emits changes; the consumer owns paging state and data.

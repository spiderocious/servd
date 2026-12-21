---
name: PageNav
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.4.0
props:
  - { name: page, type: number, default: undefined }
  - { name: pages, type: number, default: undefined }
  - { name: onPage, type: "(page: number) => void", default: undefined }
  - { name: siblingCount, type: number, default: 1 }
  - { name: className, type: string, default: undefined }
states: [default, "first page (prev disabled)", "last page (next disabled)", "collapsed with ellipsis"]
depends_on: []
tokens:
  - --color-brand
  - --color-page
  - --color-text-primary
  - --color-text-muted
  - --radius-input
---

## What it is

Numbered page navigation: `‹ 1 … 5 6 [7] 8 9 … 150 ›`. The current page is a filled brand chip, the
rest are ghost buttons, and hidden runs of pages collapse to a non-interactive `…`. Prev/next arrows
sit at the ends and disable at the bounds. A richer sibling of `Pagination` — which shows only
`« ‹ page / pages › »` plus a rows-per-page menu — for when the user needs to jump straight to a
specific numbered page.

## When to use / not use

- **Use** under a long paged list or `DataTable` where jumping to an arbitrary page matters (e.g. the
  audit log's hundreds of pages). The consumer owns page state and fetching.
- **Do not** use for a 2–3 page list where `Pagination`'s prev/next is enough, for infinite scroll, or
  to hold data-fetching logic. It renders `null` when `pages <= 1`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `page` | `number` | — | 1-based current page. |
| `pages` | `number` | — | Total pages. Renders nothing when `<= 1`. |
| `onPage` | `(page) => void` | — | Navigation callback (page number, or current ∓ 1 from the arrows). |
| `siblingCount` | `number` | `1` | Pages shown on each side of the current page before collapsing to `…`. |
| `className` | `string` | — | Passthrough. |

## Behavior

- Always shows the first and last page; shows the current page with `siblingCount` neighbours each
  side; inserts `…` wherever a run is hidden — but never collapses a *single* hidden page into a `…`
  (it shows that page instead), so the control's width stays stable while paging.
- Prev disables at page 1, next at the last page (`aria-label` + `opacity-40`).
- The active page carries `aria-current="page"`; each number button is labelled `Page N`.
- Presentational: it reflects `page` and emits `onPage`; the consumer owns paging state and data.

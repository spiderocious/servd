---
name: Board
kind: component
status: stable
audience: [kitchen]
figma: "2107:418"
since: 0.3.0
props:
  - { name: children, type: ReactNode, default: undefined }
  - { name: className, type: string, default: undefined }
states: [default, "phone (stacked)", "empty column"]
depends_on: []
tokens:
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
---

## What it is

The status-column layout for a kanban-style flow. `Board` lays its `BoardColumn`s as **equal columns
that fill the full width** (a 1/3 share each on tablet/desktop, Figma 2107:418) and **stacks them into a
single full-width column on phone** (Figma 2115:683) — not a fixed-width, horizontally scrolling lane.
`BoardColumn` is a column with a header (title + optional count + accent dot) and a vertical stack of
cards. Built for the kitchen orders board (`kitchen-board-screen.tsx`: New / Preparing / Ready).

## When to use / not use

- **Use** for a status-column flow where items move between columns: the kitchen orders board.
- **Do not** put the card design here — cards are consumer content (the app-local `KitchenTicket`). Do
  not use for a plain list (use `Stack`/`DataTable`). Board holds **no drag-and-drop**; if a screen needs
  DnD, that's app logic layered on top (and a flagged `DnD` gap).

## Props

### `Board`
| Prop | Type | Default | Notes |
|---|---|---|---|
| `children` | `ReactNode` | — | The `BoardColumn`s. |

### `BoardColumn`
| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `ReactNode` | — | Column heading. |
| `count` | `number` | — | Optional count after the title. |
| `accentClassName` | `string` | — | Token color class for the header dot (e.g. `bg-warning`). |
| `children` | `ReactNode` | — | The cards. |
| `emptyState` | `ReactNode` | — | Shown when the column is empty. |

## Behavior

- `Board` is a CSS grid: `grid-cols-1` on phone (`base`) → columns stack full-width, left-aligned, and
  the page scrolls; `md:grid-cols-3` on tablet/desktop → three equal columns (`minmax(0,1fr)` each) that
  fill the full width, with the board taking the full available height (`md:h-full md:overflow-hidden`).
- A column never sets its own width (`min-w-0`, no fixed px); it is sized by its grid cell.
- Each column's header is sticky; on `md`+ the card area scrolls vertically inside the fixed-height
  board, while on phone the column grows to its content.
- Pure layout + tokens; no card styling, no DnD, no data.

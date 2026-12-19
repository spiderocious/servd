---
name: Board
kind: component
status: stable
audience: [kitchen]
figma: TBD
since: 0.3.0
props:
  - { name: children, type: ReactNode, default: undefined }
  - { name: className, type: string, default: undefined }
states: [default, "narrow (horizontal scroll)", "empty column"]
depends_on: []
tokens:
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
---

## What it is

A horizontal lane layout for a kanban-style flow. `Board` lays `BoardColumn`s left-to-right and scrolls
horizontally when they don't fit; `BoardColumn` is a lane with a sticky header (title + optional count +
accent dot) and a vertical, scrollable stack of cards. Built from the kitchen orders board
(`kitchen-orders-board-screen.tsx`: New / Cooking / Ready columns).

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

- `Board` is `overflow-x-auto`; columns are fixed-width (320px) and scroll horizontally on narrow screens
  (tablet/kiosk is the primary target).
- Each column's header is sticky within the column; the card area scrolls vertically independently.
- Pure layout + tokens; no card styling, no DnD, no data.

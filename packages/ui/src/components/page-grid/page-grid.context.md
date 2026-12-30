---
name: PageGrid
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.5.0
props:
  - { name: pages, type: "PageGridItem[]", default: undefined }
  - { name: onReorder, type: "(ids: string[]) => void", default: undefined }
  - { name: onRemove, type: "(id: string) => void", default: undefined }
  - { name: onAdd, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [default, blurry, uploading, error, dragging]
depends_on: []
tokens:
  - --color-warning
  - --color-positive
  - --color-brand
---

## What it is

The "N pages added" grid of the AI-Snap phone flow (Figma 6060:31476): 3-up page tiles with a "Page N" chip, a
"Looks good / Looks blurry" caption (blurry tiles outlined amber), a remove button and an "Add page" tile.
**Press and hold** a tile to pick it up, drag over another to reorder, release to drop.

## When to use / not use

- **Use** for an ordered set of page photos. **Not** for large galleries or keyboard-only reordering (the desktop photos
  screen has its own drag handling).

## Behavior

- Hold ~350 ms without moving (more than 8 px cancels it, so scrolling still works) → vibrates, lifts the tile, and the
  page stops scrolling while dragging. `onReorder` fires once, on drop, with the full id order.
- Presentational: the parent owns the list and persists the order.

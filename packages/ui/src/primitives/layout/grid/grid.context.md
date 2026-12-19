---
name: Grid
kind: layout
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: as, type: ElementType, default: "div" }
  - { name: cols, type: "1|2|3|4|5|6|12 | { base?, md?, lg? }", default: undefined }
  - { name: gap, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: flow, type: "'row' | 'col' | 'dense'", default: undefined }
states: [default]
depends_on: []
tokens:
  - --space-1
  - --space-2
  - --space-3
  - --space-4
  - --space-5
  - --space-6
  - --space-8
  - --space-10
  - --space-12
  - --space-16
---

## What it is

The CSS-grid layout primitive. `cols` is either a fixed column count or a **responsive object**
`{ base, md, lg }` that maps to `grid-cols-N md:grid-cols-N lg:grid-cols-N`. `gap` is a token
spacing key. Use it for card grids, menu-item grids, stat tiles — any two-dimensional/column layout.

## When to use / not use

- **Use** for a grid of equal cells (item cards, stat tiles) or a fixed N-column layout.
- **Use** the responsive form for layouts that reflow (`cols={{ base: 1, md: 2, lg: 3 }}`).
- **Use** `Flex`/`Row`/`Stack` for one-dimensional flow instead.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `cols` | count `1-6,12` or `{ base?, md?, lg? }` | — | Fixed or responsive column count. |
| `gap` | spacing key | — | Space between cells (`--space-*`). |
| `flow` | `'row' \| 'col' \| 'dense'` | — | `grid-auto-flow`. |
| `as` | `ElementType` | `div` | Render a different element. |

## States

`default` — structural only.

## Examples

```tsx
import { Grid } from '@servd/ui'

// Responsive card grid: 1 col on mobile, 2 on md, 3 on lg
<Grid cols={{ base: 1, md: 2, lg: 3 }} gap={4}>
  {items.map((it) => <ItemCard key={it.id} item={it} />)}
</Grid>

// Fixed 2-column
<Grid cols={2} gap={3}>…</Grid>
```

Derived from `className="grid grid-cols-2 gap-4"` / responsive `md:grid-cols-3` grids across
`frontend/src/**` (menu grids, stat rows).

## Do / Don't

- ✅ `<Grid cols={{ base: 1, md: 2, lg: 3 }} gap={4}>`
- ❌ `<div className="grid grid-cols-[repeat(3,1fr)] gap-4">` — arbitrary tracks defeat the layer.

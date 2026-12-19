---
name: Spacer
kind: layout
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: size, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: grow, type: boolean, default: false }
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

An empty, `aria-hidden` element that inserts space. Two modes: a **fixed** `size` (a spacing-grid
box, works in a row or a column) or **`grow`** (a `flex-1` filler that pushes flex siblings apart).
Prefer a parent's `gap` for even spacing; reach for `Spacer` for a one-off gap or a push.

## When to use / not use

- **Use `grow`** inside a `Flex`/`Row` to push the next item to the far edge (e.g. a trailing action).
- **Use `size`** for a single deliberate gap that doesn't fit the container's uniform `gap`.
- **Do not** scatter fixed spacers to fake a uniform rhythm — use the container `gap` instead.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `size` | spacing key | — | Fixed square spacer on the 4pt grid. Ignored if `grow`. |
| `grow` | `boolean` | `false` | Flexible `flex-1` filler. |

## States

`default` — structural, non-visible.

## Examples

```tsx
import { Row, Spacer } from '@servd/ui'

<Row>
  <Title />
  <Spacer grow />
  <Actions />
</Row>

<Spacer size={6} />   // a one-off 24px gap
```

## Do / Don't

- ✅ `<Spacer grow />` to push items apart in a `Row`.
- ❌ many `<Spacer size={4} />` between every item — set `gap={4}` on the parent instead.

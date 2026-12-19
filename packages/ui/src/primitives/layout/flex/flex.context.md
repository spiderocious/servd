---
name: Flex
kind: layout
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: as, type: ElementType, default: "div" }
  - { name: direction, type: "'row' | 'col'", default: "row" }
  - { name: gap, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: align, type: "'start'|'center'|'end'|'stretch'|'baseline'", default: undefined }
  - { name: justify, type: "'start'|'center'|'end'|'between'|'around'|'evenly'", default: undefined }
  - { name: wrap, type: boolean, default: false }
  - { name: inline, type: boolean, default: false }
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

The flexbox layout primitive. Lays children out in a row or column with a token spacing `gap` and
named alignment. `Stack` (vertical) and `Row` (horizontal) are shorthands over `Flex` for the two
common cases; reach for `Flex` directly when you need `wrap`, `inline`, or a non-default
`align`/`justify` combination.

## When to use / not use

- **Use** for one-dimensional layout — a row of controls, a column of fields, a wrapping tag list.
- **Use** `Grid` instead for two-dimensional / column-count layouts.
- **Do not** set `gap` with margins on children; use the `gap` prop so spacing stays on the grid.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `direction` | `'row' \| 'col'` | `row` | Main axis. |
| `gap` | spacing key | — | Space between children (`--space-*`). |
| `align` | `start\|center\|end\|stretch\|baseline` | — | `align-items`. |
| `justify` | `start\|center\|end\|between\|around\|evenly` | — | `justify-content`. |
| `wrap` | `boolean` | `false` | Wrap onto multiple lines. |
| `inline` | `boolean` | `false` | `inline-flex` instead of `flex`. |
| `as` | `ElementType` | `div` | Render a different element. |

## States

`default` — structural only.

## Examples

```tsx
import { Flex } from '@servd/ui'

<Flex gap={3} align="center" justify="between">
  <Title />
  <Actions />
</Flex>

<Flex direction="col" gap={4}>…</Flex>   // or just <Stack gap={4}>
<Flex wrap gap={2}>{tags}</Flex>
```

Derived from the pervasive `className="flex items-center justify-between gap-3"` wrappers across
`frontend/src/**`, which the layout layer replaces.

## Do / Don't

- ✅ `<Flex gap={3} align="center">`
- ✅ `<Flex direction="col" gap={4}>` (or `<Stack gap={4}>`)
- ❌ `<div className="flex items-center gap-3">` in a screen — use `Flex`/`Row`/`Stack`.

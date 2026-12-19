---
name: Row
kind: layout
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: as, type: ElementType, default: "div" }
  - { name: gap, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: align, type: "'start'|'center'|'end'|'stretch'|'baseline'", default: "center" }
  - { name: justify, type: "'start'|'center'|'end'|'between'|'around'|'evenly'", default: undefined }
states: [default]
depends_on: [Flex]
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

A horizontal `Flex`, cross-aligned `center` by default — the shorthand for a left-to-right row
(toolbar, label + value, icon + text, header with trailing actions).

## When to use / not use

- **Use** for a horizontal group of items that should sit on one line, vertically centered.
- **Use** `justify="between"` for the header/actions split; `Stack` for vertical; `Grid` for columns.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `gap` | spacing key | — | Horizontal space between children. |
| `align` | `start\|center\|end\|stretch\|baseline` | `center` | Vertical alignment (center is the common case). |
| `justify` | `start\|center\|end\|between\|around\|evenly` | — | Horizontal distribution. |
| `as` | `ElementType` | `div` | Render a different element. |

## States

`default` — structural only.

## Examples

```tsx
import { Row } from '@servd/ui'

<Row gap={2}><Icon /><span>Label</span></Row>
<Row justify="between"><Title /><Actions /></Row>
```

Derived from `className="flex items-center gap-2"` / `"...justify-between"` rows across
`frontend/src/**`.

## Do / Don't

- ✅ `<Row gap={2}>` · `<Row justify="between">`
- ❌ `<div className="flex items-center justify-between">` in a screen.

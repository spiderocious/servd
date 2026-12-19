---
name: Stack
kind: layout
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: as, type: ElementType, default: "div" }
  - { name: gap, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: align, type: "'start'|'center'|'end'|'stretch'|'baseline'", default: undefined }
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

A vertical `Flex` — the shorthand for stacking children down the page with a token `gap`. It is
the most common layout in the app (fields in a form, rows in a list, sections in a screen).

## When to use / not use

- **Use** to stack elements vertically with even spacing.
- **Use** `Row` for horizontal, `Flex` when you need `wrap`/`justify`/`inline`, `Grid` for columns.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `gap` | spacing key | — | Vertical space between children (`--space-*`). |
| `align` | `start\|center\|end\|stretch\|baseline` | — | Horizontal alignment of children. |
| `as` | `ElementType` | `div` | Render a different element. |

## States

`default` — structural only.

## Examples

```tsx
import { Stack } from '@servd/ui'

<Stack gap={4}>
  <Field label="Name" />
  <Field label="Phone" />
</Stack>
```

Derived from `className="flex flex-col gap-4"` wrappers throughout `frontend/src/**`.

## Do / Don't

- ✅ `<Stack gap={4}>`
- ❌ `<div className="flex flex-col gap-4">` in a screen.

---
name: Center
kind: layout
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: as, type: ElementType, default: "div" }
  - { name: inline, type: boolean, default: false }
states: [default]
depends_on: []
tokens: []
---

## What it is

Centers its children on both axes (`display: grid; place-items: center`). The one-liner for a
spinner in a panel, an empty-state block, or a lone centered CTA. Purely structural — no tokens.

## When to use / not use

- **Use** to center a single thing (or a small group) within a region.
- **Use** `Flex`/`Stack` with `align`/`justify` when you also need flow/gap between several children.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `inline` | `boolean` | `false` | `inline-grid` instead of `grid`. |
| `as` | `ElementType` | `div` | Render a different element. |

## States

`default` — structural only.

## Examples

```tsx
import { Center, Box } from '@servd/ui'

<Box h="full"><Center><Spinner /></Center></Box>
```

Derived from `className="grid place-items-center"` / `"flex items-center justify-center"` centering
wrappers across `frontend/src/**` (loading + empty states).

## Do / Don't

- ✅ `<Center><Spinner /></Center>`
- ❌ `<div className="flex items-center justify-center">` in a screen.

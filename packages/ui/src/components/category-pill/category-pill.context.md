---
name: CategoryPill
kind: component
status: stable
audience: [guest, owner, waiter]
figma: TBD
since: 0.1.0
props:
  - { name: label, type: string, default: undefined }
  - { name: active, type: boolean, default: false }
  - { name: onClick, type: "() => void", default: undefined }
states: [default, active]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --radius-pill
---

## What it is

A selectable category chip. `CategoryPill.Row` renders a horizontal, scrollable, single-select row of
them — pass the label list, the active label, and an `onSelect` handler.

## When to use / not use

- **Use** `CategoryPill.Row` for a menu/category filter strip (the common case).
- **Use** a bare `<CategoryPill>` only when you're laying out the chips yourself.

## Props

**`CategoryPill`**

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | `string` | — | Chip text. |
| `active` | `boolean` | `false` | Brand fill when selected. |
| `onClick` | `() => void` | — | |

**`CategoryPill.Row`**

| Prop | Type | Default | Notes |
|---|---|---|---|
| `categories` | `string[]` | — | Labels in order. |
| `active` | `string` | — | Active label (matched by value). |
| `onSelect` | `(category: string) => void` | — | |

## States

`default` · `active`.

## Examples

```tsx
import { CategoryPill } from '@servd/ui'

<CategoryPill.Row categories={cats} active={active} onSelect={setActive} />
<CategoryPill label="Popular" active />
```

**Compound decision:** namespaced as `CategoryPill` + `CategoryPill.Row` (per approved plan). Old
frontend exported `CategoryPill` + `CategoryPillRow` as siblings. Call sites: `design-system-screen.tsx`.

## Do / Don't

- ✅ `<CategoryPill.Row …/>` for the strip.
- ❌ re-implement the scroll row in a screen.

## Overflow — "More ▾" (RFC #6 §3.1 prop-gap, DEFERRED)

The extraction (PF-07) flagged a Figma "More ▾" overflow for the category strip. `CategoryPill.Row`
currently handles overflow by **horizontal scroll** (`overflow-x-auto scrollbar-none`) — a valid,
already-working responsive pattern that needs no measurement. A "collapse overflow into a More menu"
variant would require runtime width measurement (ResizeObserver) for a single, uncertain call site, so it
is **deferred** rather than built speculatively (consistent with the evidence-driven rule). If the port
finds the scroll strip genuinely insufficient on a real screen, add an opt-in `overflowMenu` prop then —
flagged to the principal, not self-promoted.

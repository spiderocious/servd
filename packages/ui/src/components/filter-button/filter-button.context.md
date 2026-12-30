---
name: FilterButton
kind: component
status: stable
audience: [owner, waiter, guest, kitchen, admin]
figma: "Filter button" (3 variants · 213:5659, 213:5663, 213:5655) — figma-sync
since: 0.1.0
props:
  - { name: state, type: "'default' | 'open' | 'applied'", default: "default" }
  - { name: count, type: number, default: undefined }
  - { name: onClick, type: "() => void", default: undefined }
states: [default, open, applied]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-border-strong
  - --color-text-primary
  - --radius-pill
---

## What it is

A pill button that opens a filter sheet and shows how many filters are applied. Three states: `default`
(resting), `open` (pressed border, while the sheet is open), `applied` (brand fill + a count chip).

## When to use / not use

- **Use** above a filterable list to open the filter controls.
- **Pass `count`** when `state="applied"` so the chip reflects the number of active filters.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `state` | `default\|open\|applied` | `default` | `applied` + `count>0` → brand fill + chip. |
| `count` | `number` | — | Active-filter count shown in the chip. |
| `onClick` | `() => void` | — | Opens the filter sheet. |

## States

`default` · `open` (sheet open) · `applied` (filters active, chip visible).

## Examples

```tsx
import { FilterButton } from '@servd/ui'

<FilterButton state="default" onClick={openFilters} />
<FilterButton state="applied" count={3} onClick={openFilters} />
```

Call sites: `design-system-screen.tsx` (thin usage — the old component is the contract).

## Do / Don't

- ✅ `<FilterButton state="applied" count={3} />`
- ❌ `<FilterButton state="applied" />` with no `count` — the chip won't show.

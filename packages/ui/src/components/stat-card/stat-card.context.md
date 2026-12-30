---
name: StatCard
kind: component
status: stable
audience: [owner, kitchen, admin]
figma: "Stat card" (7 variants · 172:6876, 172:6883, 2003:7884 …) — figma-sync
since: 0.1.0
props:
  - { name: label, type: string, default: undefined }
  - { name: value, type: string, default: undefined }
  - { name: delta, type: string, default: undefined }
  - { name: deltaDirection, type: "'up' | 'down' | 'neutral'", default: "neutral" }
  - { name: selected, type: boolean, default: false }
  - { name: meta, type: string, default: undefined }
  - { name: loading, type: boolean, default: false }
states: [default, selected, delta-up, delta-down, loading]
depends_on: [Skeleton]
tokens:
  - --color-panel-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --color-positive-fg
  - --color-negative-fg
---

## What it is

A KPI tile: a label, a large value, an optional trend delta (colored ↑/↓ icon + text), and an
optional meta line. `selected` strengthens the border to mark the focused metric.

## When to use / not use

- **Use** for dashboard / kitchen KPI rows (gross sales, order counts, prep times).
- **See the scope note** for the richer reports-screen stat card — that's a separate design.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | `string` | — | Metric name. |
| `value` | `string` | — | Pre-formatted value (money/number — formatting is the screen's job). |
| `delta` | `string` | — | Trend text, e.g. `+12%`. |
| `deltaDirection` | `up\|down\|neutral` | `neutral` | Colors the icon; `neutral` shows no icon. |
| `selected` | `boolean` | `false` | Strong border. |
| `meta` | `string` | — | Secondary line. |
| `loading` | `boolean` | `false` | Renders a shape-matched skeleton inside the same card shell (no resize when the value lands). Pair with `QueryState`'s `skeleton` slot. |

## States

`default` · `selected` · `delta-up` (positive) · `delta-down` (negative) · `loading` (skeleton in the real card shell).

## Examples

```tsx
import { StatCard } from '@servd/ui'

// owner-dashboard-screen.tsx — real usage is the label/value subset
<StatCard label="Gross sales" value={formatMoney(summary.gross)} />
<StatCard label="Orders" value={String(summary.orders)} />
```

**Scope:** shared contract only. The owner **reports** screens use a *different* stat card (a
`DeltaChip` pill ↑/↓ on paid/danger tokens + a help icon + a "vs prev. period" label + a `sub` line,
at a smaller `p-[16px]` / `text-[22px]` scale, in `owner/screen/parts/report-ui.tsx`). That richer
variant is deferred to the screen port per the user's cards-milestone decision (separate components,
not a shared expand) — Agent 2 keeps it local. Real call sites of THIS card:
`owner-dashboard-screen.tsx`, `kitchen-dashboard-screen.tsx` (both the `label`/`value` subset).

## Do / Don't

- ✅ pass a pre-formatted `value` string.
- ❌ don't shoehorn the reports DeltaChip/help/sub layout into this card — it's a separate component.

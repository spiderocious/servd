---
name: MetricCard
kind: component
status: stable
audience: [owner]
figma: "205:51229"
since: 0.1.0
props:
  - { name: label, type: string, default: undefined }
  - { name: value, type: string, default: undefined }
  - { name: help, type: string, default: undefined }
  - { name: delta, type: string, default: undefined }
  - { name: deltaDirection, type: "'up' | 'down'", default: "up" }
  - { name: deltaLabel, type: string, default: undefined }
  - { name: meta, type: string, default: undefined }
  - { name: loading, type: boolean, default: false }
states: [default, delta-up, delta-down, with-help, loading]
depends_on: [Skeleton]
tokens:
  - --color-panel-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --color-positive-bg
  - --color-positive-fg
  - --color-negative-bg
  - --color-negative-fg
---

## What it is

The compact KPI tile used on **Finance** and the **Reports** screens (Figma 205:51229): a label with
an optional help icon, a 22px value, a coloured **delta pill** (↑/↓ on a tinted background) with a
"vs prev." label, and a meta caption. Denser (`p-[16px]`) than the dashboard's `StatCard`.

## When to use / not use

- **Use** for the Finance headline stats and the Reports metric rows.
- **Not** for the dashboard KPI row — that is the larger `StatCard` (bigger value, `selected` border,
  no help icon / pill). This is the deliberate "separate component" the `StatCard` scope note calls out.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | `string` | — | Metric name. |
| `value` | `string` | — | Pre-formatted value (money/number — formatting is the screen's job). |
| `help` | `string` | — | Tooltip text; shows a help icon by the label. Omit to hide it. |
| `delta` | `string` | — | Trend magnitude, e.g. `12.4%`. |
| `deltaDirection` | `up\|down` | `up` | Colours the pill: `up` green, `down` red. |
| `deltaLabel` | `string` | — | Caption beside the pill, e.g. `vs prev. week`. |
| `meta` | `string` | — | Secondary caption line. |
| `loading` | `boolean` | `false` | Renders a shape-matched skeleton inside the same card shell (no resize when the value lands). Pair with `QueryState`'s `skeleton` slot. |

## States

`default` · `delta-up` (green pill) · `delta-down` (red pill) · `with-help` (help icon shown) · `loading` (skeleton in the real card shell).

## Examples

```tsx
import { MetricCard } from '@servd/ui'

<MetricCard
  label="Total sales"
  value={formatMoney(summary.paidGross)}
  help="What guests paid, incl. VAT and service"
  delta="12.4%"
  deltaDirection="up"
  deltaLabel="vs prev. week"
  meta="What guests paid, incl. VAT and service"
/>
```

## Do / Don't

- ✅ pass a pre-formatted `value` string.
- ❌ don't use for the dashboard KPI row — use `StatCard` there.

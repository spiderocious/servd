---
name: Chart
kind: component
status: stable
audience: [owner, kitchen, admin]
figma: "Weekly sales chart" (3 variants · 2048:7136, 6006:2541, 6129:12009) — figma-sync
since: 0.3.0
props:
  - { name: type, type: "'bar' | 'line' | 'area' | 'donut'", default: undefined }
  - { name: data, type: "ChartPoint[] | DonutSegment[]", default: undefined }
  - { name: highlightIndex, type: number, default: undefined }
  - { name: highlightTooltip, type: boolean, default: "false (bar only)" }
  - { name: formatValue, type: "(v: number) => string", default: "String" }
  - { name: height, type: number, default: "220 (bar/line/area)" }
  - { name: yAxis, type: "boolean | number", default: undefined }
  - { name: size, type: number, default: "200 (donut)" }
  - { name: centerLabel, type: string, default: undefined }
  - { name: centerSub, type: string, default: undefined }
  - { name: label, type: string, default: undefined }
  - { name: className, type: string, default: undefined }
states: [bar, line, area, donut, "hover tooltip", "highlighted point/bar"]
depends_on: []
tokens:
  - --color-chart-bar
  - --color-brand-primary
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --color-tooltip-bg
  - --color-text-on-dark
  - --color-positive
  - --color-warning
  - --color-info
  - --color-negative
---

## What it is

One dependency-free SVG chart covering the three shapes the app needs (RFC #6 #5), chosen by `type`:

- **`bar`** — owner dashboard "gross sales this week". Highlight one bar via `highlightIndex`.
- **`line` / `area`** — kitchen "orders by hour"; `gross-sales-chart.tsx` is the hand-rolled reference.
- **`donut`** — finance "how guests paid" (proportion), with a legend + optional center total.

Axis labels, a hover tooltip, and a highlighted point/bar. No chart library — plain SVG against design
tokens, so it themes in light/dark and keeps the package zero-dep.

## When to use / not use

- **Use** for the dashboard/report/finance/kitchen analytics above.
- **Do not** reach for a full charting grammar (stacked/grouped multi-series, zoom, brushing) — if a
  screen needs that, flag it; this is the shape the extraction found, not a charting framework.

## Props (discriminated on `type`)

| Prop | Applies to | Notes |
|---|---|---|
| `data` | all | `ChartPoint[]` (`{label, value}`) for bar/line/area; `DonutSegment[]` (`{label, value, colorClassName?}`) for donut. |
| `highlightIndex` | bar/line/area | Index drawn in brand (e.g. latest/selected). |
| `highlightTooltip` | bar | Pin a tooltip over the highlighted bar even with no hover (dashboard "Today · ₦…"). |
| `formatValue` | all | Formats values in the axis/tooltip/legend (e.g. money). |
| `height` | bar/line/area | px, default 220. |
| `yAxis` | bar/line/area | Show a left value axis + horizontal gridlines; pass a tick count (default 5). |
| `size` | donut | diameter px, default 200. |
| `centerLabel` / `centerSub` | donut | Center total + caption. |
| `label` | all | SVG `aria-label`. |

## Behavior

- Scales to the data's max; bars/points are hoverable and show a tooltip; line/area add full-height
  invisible hover columns so the tooltip tracks between points.
- Donut segments are stroked arcs sharing a default token palette (brand/positive/warning/info/negative),
  overridable per segment via `colorClassName`; a legend lists label + formatted value.
- `type` is exhaustively handled (`never` guard). Uses Tailwind `fill-*`/`stroke-*` utilities generated
  from the `@theme` color map — the first components in the library to do so.

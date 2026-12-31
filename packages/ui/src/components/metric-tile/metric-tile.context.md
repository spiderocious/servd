---
name: MetricTile
kind: component
status: stable
audience: [owner]
since: 0.1.0
figma: "6329:117959"
props:
  - { name: label, type: string, default: undefined }
  - { name: value, type: string, default: undefined }
  - { name: loading, type: boolean, default: false }
states: [default, loading]
depends_on: [Skeleton]
tokens:
  - --color-panel-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
---

# MetricTile

The plain **label-over-value** metric tile from the Customer detail header (Figma `6329:117959`).

- Geometry: `p-[20px]`, `rounded-[12px]`, hairline `border-border`, `bg-panel`, `gap-[6px]`.
- Type: label `14px` muted; value `24px` medium, `text` tone.
- No delta pill, help icon or meta line — that is deliberately simpler and **smaller** than:
  - `StatCard` — the 30px dashboard KPI (`px-[24px] pt-[20px] pb-[22px]`), with delta + meta.
  - `MetricCard` — the 22px Finance/Reports tile (`p-[16px]`) with a coloured delta pill + help icon.

Per the design-system shared-vs-separate rule, this distinct geometry is its own component rather
than another boolean overload of `StatCard`/`MetricCard`. Use it for compact, delta-free metric rows
(e.g. Customer detail's Visits · Total spent · Average order · Last order).

## Usage

```tsx
<Grid cols={{ base: 1, md: 2, lg: 4 }} gap={4}>
  <MetricTile label="Visits" value="6" />
  <MetricTile label="Total spent" value="₦48,500" />
  <MetricTile label="Average order" value="₦8,083" />
  <MetricTile label="Last order" value="Today, 2:14 PM" />
</Grid>
```

Pair `loading` with `QueryState`'s `skeleton` slot so the tile keeps its shell while the value loads.

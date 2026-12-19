---
name: ComparePlansTable
kind: component
status: stable
audience: [guest, owner]
figma: TBD
since: 0.1.0
props:
  - { name: rows, type: "CompareRow[]", default: undefined }
  - { name: className, type: string, default: undefined }
states: [default]
depends_on: []
tokens:
  - --color-border-subtle
  - --color-panel-bg
  - --color-text-muted
  - --color-text-primary
  - --color-text-disabled
  - --color-positive-fg
---

## What it is

The "Compare plans" feature grid: a header row (Starter / Pro / Business) over one row per feature,
each with a ✓ (included, `positive-fg`) or ✗ (`text-disabled`) cell per plan.

## When to use / not use

- **Use** on a pricing / upgrade screen to contrast plan feature sets.
- For a single plan's summary card use `PlanCard`; for the yearly/monthly switch use `BillingCycleToggle`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `rows` | `CompareRow[]` | — | One per feature. `CompareRow = { label, starter, pro, business }`, each plan a `boolean`. |
| `className` | `string` | — | Wrapper overrides. |

## Behavior

Single component. The per-plan ✓/✗ `Cell` is a private helper, not exported — consumers only ever pass
`rows`. Ported from the old frontend `ui/components/compare-plans-table.tsx`; same design + behavior,
Tailwind v4 shorthand, and meemaw `<Repeat>` replaced with `rows.map` (no meemaw in `@servd/ui`).

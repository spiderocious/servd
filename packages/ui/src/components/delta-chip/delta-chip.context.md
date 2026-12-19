---
name: DeltaChip
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.3.0
props:
  - { name: value, type: number, default: undefined }
  - { name: format, type: "(v: number) => string", default: "+N% / -N%" }
  - { name: polarity, type: "'up-good' | 'up-bad'", default: "up-good" }
  - { name: hideArrow, type: boolean, default: "false" }
  - { name: className, type: string, default: undefined }
states: [positive, negative, flat, "no arrow"]
depends_on: []
tokens:
  - --color-positive
  - --color-positive-bg
  - --color-negative
  - --color-negative-bg
  - --color-kbd-bg
  - --color-text-muted
---

## What it is

An ↑/↓ percentage-change chip with a tone. The RFC #4 app-local deferral, promoted to a shared component
(RFC #6 #17). **Standalone** — reports use it inside table cells (`report-ui.tsx`) — AND composed by
`StatCard` via its `deltaSlot` prop. Direction comes from the sign of `value`; `polarity` decides whether
up is green or red.

## When to use / not use

- **Use** anywhere a trend delta is shown: dashboard StatCards (`<StatCard deltaSlot={<DeltaChip .../>} />`),
  report rows/cells, finance comparisons.
- **Do not** hard-code green = up — use `polarity="up-bad"` for cost/refund metrics where an increase is
  bad. For a plain value with no trend, don't use this.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `number` | — | Signed change; sign → direction + default tone. |
| `format` | `(v) => string` | `+N% / -N%` | Formats the number. |
| `polarity` | `'up-good' \| 'up-bad'` | `up-good` | Whether an increase is green (sales) or red (cost). |
| `hideArrow` | `boolean` | `false` | Number only, no trend arrow. |

## Behavior

- `value > 0` → up arrow; `< 0` → down; `= 0` → flat (neutral `kbd-bg` chip, no arrow).
- Tone: `good` (up with `up-good`, or down with `up-bad`) → positive; otherwise negative.
- Pairs with `StatCard`'s `deltaSlot` so the card can show a chip instead of its built-in inline delta.

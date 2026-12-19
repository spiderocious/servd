---
name: PlanCard
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.1.0
props:
  - { name: name, type: string, default: undefined }
  - { name: price, type: string, default: undefined }
  - { name: period, type: string, default: "/ year" }
  - { name: tagline, type: string, default: undefined }
  - { name: tag, type: string, default: undefined }
  - { name: features, type: "string[]", default: undefined }
  - { name: ctaLabel, type: string, default: "Start free month" }
  - { name: highlighted, type: boolean, default: false }
  - { name: selected, type: boolean, default: false }
  - { name: onSelect, type: "() => void", default: undefined }
states: [default, highlighted, selected]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-brand-primary
  - --color-brand-primary-muted
  - --color-brand-primary-hover
  - --color-text-primary
  - --color-text-muted
  - --color-positive-fg
  - --radius-pill
---

## What it is

A subscription plan card: a header (name, optional tag, price + period, tagline, CTA) over a
"What's included" feature list. `highlighted` accents the plan (filled header + primary CTA);
`selected` marks the chosen one (brand border, CTA reads "Selected").

## When to use / not use

- **Use** on the plan-select / pricing screen.
- Pair with `BillingCycleToggle` to switch the price per cycle, and `ComparePlansTable` below.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | `string` | — | |
| `price` | `string` | — | Pre-formatted (per cycle — the screen computes it). |
| `period` | `string` | `/ year` | Suffix after the price. |
| `tagline` | `string` | — | One-line pitch. |
| `tag` | `string` | — | Chip next to the name. |
| `features` | `string[]` | — | Checklist. |
| `ctaLabel` | `string` | `Start free month` | Overridden to "Selected" when `selected`. |
| `highlighted` | `boolean` | `false` | Brand-accented. |
| `selected` | `boolean` | `false` | Chosen. |
| `onSelect` | `() => void` | — | |

## States

`default` · `highlighted` · `selected`.

## Examples

```tsx
import { PlanCard } from '@servd/ui'

// auth/screen/plan-select-screen.tsx
<PlanCard name={plan.name} price={price} period={period} tagline={copy.tagline}
          features={copy.features} highlighted={copy.highlighted} selected={isSelected}
          onSelect={() => select(plan.id)} />
```

## Do / Don't

- ✅ compute price-per-cycle in the screen; pass a formatted `price`.
- ❌ don't bake plan copy here — pass `tagline`/`features` from the screen's copy map.

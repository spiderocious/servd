---
name: BestSellerCard
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.1.0
props:
  - { name: rank, type: number, default: undefined }
  - { name: itemName, type: string, default: undefined }
  - { name: category, type: string, default: undefined }
  - { name: gross, type: string, default: undefined }
  - { name: orderCount, type: number, default: undefined }
states: [default, ranked]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --radius-card
---

## What it is

A ranked row for the best-sellers report: an optional rank badge, the item name + category, and a
trailing gross revenue with an order count.

## When to use / not use

- **Use** in the owner reports "top items" list.
- For a generic list row use `ListRow`; this one is specialized for the item + gross + count shape.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `rank` | `number` | — | Rank badge (omit for an unranked row). |
| `itemName` | `string` | — | |
| `category` | `string` | — | |
| `gross` | `string` | — | Pre-formatted revenue. |
| `orderCount` | `number` | — | Shown as `{n} orders`. |

## States

`default` · `ranked` (badge visible).

## Examples

```tsx
import { BestSellerCard } from '@servd/ui'

<BestSellerCard rank={1} itemName="Jollof rice" category="Rice" gross="₦184,000" orderCount={212} />
```

Call sites: `design-system-screen.tsx` (thin usage — old component is the contract).

## Do / Don't

- ✅ pre-format `gross`.
- ❌ don't compute revenue here — the screen formats money.

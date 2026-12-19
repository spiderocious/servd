---
name: ItemCardGrid
kind: component
status: stable
audience: [guest, owner]
figma: TBD
since: 0.1.0
props:
  - { name: name, type: string, default: undefined }
  - { name: price, type: string, default: undefined }
  - { name: originalPrice, type: string, default: undefined }
  - { name: variationCount, type: number, default: undefined }
  - { name: imageUrl, type: string, default: undefined }
  - { name: onClick, type: "() => void", default: undefined }
states: [default, with-image, discounted, with-variations]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --color-text-disabled
  - --radius-card
---

## What it is

A square menu-item card for a grid layout: a 1:1 image (or a fork/plate placeholder), an optional
"{n} variations" chip, then the name and price (with an optional struck-through original price).

## When to use / not use

- **Use** in a menu grid. For the wider, display-font featured card use `ItemCardPopular`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | `string` | — | |
| `price` | `string` | — | Pre-formatted. |
| `originalPrice` | `string` | — | Struck-through when present. |
| `variationCount` | `number` | — | Chip shows when `> 0`. |
| `imageUrl` | `string` | — | Placeholder shown when absent. |
| `onClick` | `() => void` | — | The card is a button. |

## States

`default` (placeholder) · `with-image` · `discounted` · `with-variations`.

## Examples

```tsx
import { ItemCardGrid } from '@servd/ui'

<ItemCardGrid name="Jollof rice" price="₦2,500" originalPrice="₦3,000" variationCount={3} onClick={open} />
```

Call sites: `design-system-screen.tsx` (thin usage — old component is the contract).

## Do / Don't

- ✅ pre-format `price`/`originalPrice`.
- ❌ don't fetch the image here — pass a resolved `imageUrl`.

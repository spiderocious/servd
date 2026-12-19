---
name: ItemDetailSheet
kind: component
status: stable
audience: [guest]
figma: TBD
since: 0.1.0
props:
  - { name: name, type: string, default: undefined }
  - { name: price, type: string, default: undefined }
  - { name: imageUrl, type: string, default: undefined }
  - { name: variations, type: "VariationGroup[]", default: "[]" }
  - { name: quantity, type: number, default: undefined }
  - { name: onQuantityChange, type: "(qty: number) => void", default: undefined }
  - { name: onAddToCart, type: "() => void", default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
  - { name: children, type: ReactNode, default: undefined }
states: [default, "no image", "with variations"]
depends_on: [Button]
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-brand-primary
  - --color-brand-primary-hover
  - --color-text-primary
  - --color-text-muted
  - --color-text-disabled
---

## What it is

The guest menu-item detail bottom-sheet panel: a close button plus a `children` slot (category pills),
a 4:3 image (or a plate placeholder when `imageUrl` is unset), name + price, optional variation-group
rows (each a tappable row with a `ChevronDown`), and a quantity stepper beside an Add-to-cart button.
**Panel content only** — host it in a `Drawer`.

## When to use / not use

- **Use** when a guest taps a menu item to configure quantity / variations before adding to cart.
- For the welcome panel use `WelcomeSheet`; for the running cart total use `CartBar`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | `string` | — | Item name (`font-display`, uppercase). |
| `price` | `string` | — | Preformatted price string. |
| `imageUrl` | `string` | — | Shows the image; omitted → plate placeholder. |
| `variations` | `VariationGroup[]` | `[]` | `{ label, required? }`. Each renders a row; `required` → "Required"/"Optional" subtitle. |
| `quantity` | `number` | — | Controlled stepper value (floor 1 on decrease). |
| `onQuantityChange` | `(qty) => void` | — | Stepper handler. |
| `onAddToCart` | `() => void` | — | CTA handler. |
| `onClose` | `() => void` | — | Close-button handler. |
| `children` | `ReactNode` | — | Category pills in the top row. |
| `className` | `string` | — | Wrapper overrides. |

## Behavior

Quantity is controlled; decrease floors at 1. Ported from the old frontend
`ui/components/item-detail-sheet.tsx`; same design + behavior, Tailwind v4 shorthand, meemaw `<Show>`
replaced with conditional rendering, inline `font-family` style → the `font-display` utility. The
variation rows are presentational here (no open/select wiring) — the screen port supplies that.

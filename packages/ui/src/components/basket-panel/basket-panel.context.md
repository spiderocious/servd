---
name: BasketPanel
kind: component
status: stable
audience: [guest]
figma: 105:21438
since: 0.9.0
props:
  - { name: lines, type: "BasketLine[]", default: undefined }
  - { name: onQtyChange, type: "(key: string, qty: number) => void", default: undefined }
  - { name: note, type: string, default: undefined }
  - { name: onNoteChange, type: "(note: string) => void", default: undefined }
  - { name: subtotal, type: "string | null", default: undefined }
  - { name: taxes, type: "string | null", default: undefined }
  - { name: total, type: "string | null", default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: onClear, type: "() => void", default: undefined }
  - { name: onCheckout, type: "() => void", default: undefined }
  - { name: checkoutDisabled, type: boolean, default: "false" }
  - { name: error, type: "string | null", default: undefined }
  - { name: progress, type: ReactNode, default: undefined }
  - { name: className, type: string, default: undefined }
states: [desktop floating card, phone bottom sheet, empty, with lines, quote loading, error]
depends_on: []
tokens: [--color-panel-bg, --color-page-bg, --color-border-subtle, --color-brand-primary, --color-text-primary, --color-text-muted, --color-overlay, --font-display]
---

## What it is
The guest basket. Desktop: a 478px floating card under the header at the content's right edge (NOT a side
panel) with a transparent click-away catcher. Phone: a bottom sheet with a rounded top and a scrim, as tall as its content and capped at 85% of the screen (scrolls inside when longer).
Header (close · "Your basket" · empty basket), lines with 98×36 steppers, an expandable "Add note" block,
Subtotal / Taxes / Total, "Go to checkout", then a `progress` slot for the Order-in-progress card.

## Props
`lines` (`BasketLine`: key, name, options, price, qty), `onQtyChange` (0 removes), `note`/`onNoteChange`,
pre-formatted `subtotal`/`taxes`/`total` (`null` → "—"), `onClose`, `onClear`, `onCheckout`,
`checkoutDisabled`, `error`, `progress` slot.

## States
desktop · phone · empty · with lines · quote loading ("—") · error.

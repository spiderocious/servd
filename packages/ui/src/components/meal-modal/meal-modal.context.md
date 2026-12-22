---
name: MealModal
kind: component
status: stable
audience: [guest]
figma: 1:5697
since: 0.9.0
props:
  - { name: tags, type: "string[]", default: undefined }
  - { name: imageUrl, type: "string | null", default: undefined }
  - { name: name, type: string, default: undefined }
  - { name: price, type: string, default: undefined }
  - { name: description, type: "string | null", default: undefined }
  - { name: variations, type: "MealOption[]", default: undefined }
  - { name: variationId, type: "string | null", default: undefined }
  - { name: onVariationChange, type: "(id: string) => void", default: undefined }
  - { name: sides, type: "MealOption[]", default: undefined }
  - { name: sideIds, type: "string[]", default: undefined }
  - { name: onSideToggle, type: "(id: string) => void", default: undefined }
  - { name: qty, type: number, default: undefined }
  - { name: onQtyChange, type: "(qty: number) => void", default: undefined }
  - { name: addLabel, type: string, default: undefined }
  - { name: canAdd, type: boolean, default: undefined }
  - { name: onAdd, type: "() => void", default: undefined }
  - { name: readOnly, type: boolean, default: "false" }
  - { name: onClose, type: "() => void", default: undefined }
states: [variation required, variation chosen, with sides, sold out, read-only preview]
depends_on: []
tokens: [--color-panel-bg, --color-page-bg, --color-border-subtle, --color-brand-primary, --color-nav-item-active, --color-text-primary, --color-text-muted, --color-overlay, --font-display]
---

## What it is
The dish detail: a 453px modal on tablet/desktop, a bottom sheet on phone (as tall as its content, capped at 85% of the screen, scrolling inside when longer). Tag chips, 244px photo
(placeholder without one), display-face name, live price, a "Variation — Required" picker row that opens to
its options (plus an optional Sides picker), and a footer with a − qty + stepper (+ in brand) and "Add to
cart". Scrim click / ✕ close it. `readOnly` = the owner preview (nothing pickable/orderable).

## Props
Content: `tags`, `imageUrl`, `name`, `price`, `description`. Pickers: `variations`/`variationId`/
`onVariationChange` (single-select), `sides`/`sideIds`/`onSideToggle` (multi). Footer: `qty`/`onQtyChange`,
`addLabel`, `canAdd`, `onAdd`. `readOnly`, `onClose`.

## States
variation required · variation chosen · with sides · sold out · read-only.

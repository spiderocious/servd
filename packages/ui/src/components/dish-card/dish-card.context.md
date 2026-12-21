---
name: DishCard
kind: component
status: stable
audience: [guest]
figma: 105:21995
since: 0.9.0
props:
  - { name: name, type: string, default: undefined }
  - { name: price, type: string, default: undefined }
  - { name: originalPrice, type: string, default: undefined }
  - { name: prepTime, type: string, default: undefined }
  - { name: imageUrl, type: "string | null", default: undefined }
  - { name: soldOut, type: boolean, default: "false" }
  - { name: onClick, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [default, no photo, discounted, sold out, hover]
depends_on: []
tokens: [--color-page-bg, --color-border-subtle, --color-text-primary, --color-text-muted, --color-text-disabled, --font-display]
---

## What it is
The storefront grid tile: hairline-bordered 227:180 image (fork-and-knife placeholder without a photo),
then name (display face) and `price • ⏱ ready in …`. 5-up on desktop, 2-up on phone. Guest-only.

## Props
`name`, `price` (pre-formatted), optional `originalPrice` (struck through), `prepTime` label, `imageUrl`,
`soldOut` (greys the name, shows "Sold out", dims the photo), `onClick`.

## States
default · no photo · discounted · sold out · hover.

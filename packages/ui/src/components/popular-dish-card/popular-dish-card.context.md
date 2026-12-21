---
name: PopularDishCard
kind: component
status: stable
audience: [guest]
figma: 105:21949
since: 0.9.0
props:
  - { name: name, type: string, default: undefined }
  - { name: price, type: string, default: undefined }
  - { name: prepTime, type: string, default: undefined }
  - { name: imageUrl, type: "string | null", default: undefined }
  - { name: soldOut, type: boolean, default: "false" }
  - { name: onClick, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [default, no photo, sold out]
depends_on: []
tokens: [--color-page-bg, --color-text-primary, --color-text-muted, --font-display]
---

## What it is
The large Popular tile: a rounded-16 photo, display-face name and `price • ⏱ time`. 3-up on desktop; a
212px swipe card on phone. Guest-only.

## Props
`name`, `price`, optional `prepTime`, `imageUrl`, `soldOut`, `onClick`.

## States
default · no photo (placeholder) · sold out.

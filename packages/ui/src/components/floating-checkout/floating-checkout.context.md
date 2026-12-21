---
name: FloatingCheckout
kind: component
status: stable
audience: [guest]
figma: 105:23024
since: 0.9.0
props:
  - { name: count, type: number, default: undefined }
  - { name: onView, type: "() => void", default: undefined }
  - { name: onEdit, type: "() => void", default: undefined }
  - { name: onCheckout, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [desktop, phone]
depends_on: []
tokens: [--color-tooltip-bg, --color-text-on-dark]
---

## What it is
The dark pill fixed to the bottom while the basket has items: "{n} orders added" + View orders · Edit ·
Checkout (white). On phone View/Edit become icon buttons. 480px centred on desktop, inset 16px on phone.

## Props
`count`, `onView`, `onEdit`, `onCheckout`.

## States
desktop (labelled buttons) · phone (icon buttons).

---
name: WelcomeSheet
kind: component
status: stable
audience: [guest]
figma: 1:4533
since: 0.1.0
props:
  - { name: restaurantName, type: string, default: undefined }
  - { name: description, type: string, default: "intro copy" }
  - { name: address, type: string, default: undefined }
  - { name: onContinue, type: "() => void", default: undefined }
states: [with address, without address]
depends_on: []
tokens: [--color-panel-bg, --color-badge-bg, --color-brand-primary, --color-text-primary, --color-text-muted, --color-overlay, --font-display]
---

## What it is
The guest welcome shown after a QR scan: the animated bowl illustration (Figma 2099:1837 — steam, chili, leaf,
sparkles on a 4s loop; reduced-motion safe), "Welcome to {restaurant}", intro copy, "Your current location"
with the branch address, and a brand Continue. A 450px centred card over a blurred scrim at md+, a bottom
sheet on phone.

## Props
`restaurantName`, optional `description`, `address` (the location row hides when empty), `onContinue`.

## States
with address · without address.

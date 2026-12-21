---
name: CallUpdatePill
kind: component
status: stable
audience: [guest]
figma: 2036:3457
since: 0.9.0
props:
  - { name: label, type: string, default: undefined }
  - { name: onClick, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [default]
depends_on: []
tokens: [--color-brand-primary, --color-brand-primary-hover, --color-text-on-dark]
---

## What it is
The floating call update: a brand pill with the bell and e.g. "Tunde is on the way · 01:24", shown when the
guest closes the call card while the call is still live. Tapping reopens the card.

## Props
`label`, `onClick`.

## States
default.

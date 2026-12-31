---
name: GuestDetailsSheet
kind: component
status: stable
audience: [guest]
figma: TBD
since: 0.9.0
props:
  - { name: restaurantName, type: "string" }
  - { name: name, type: "string" }
  - { name: onNameChange, type: "(value: string) => void" }
  - { name: phone, type: "string" }
  - { name: onPhoneChange, type: "(value: string) => void" }
  - { name: phoneError, type: "string | null" }
  - { name: onSubmit, type: "() => void" }
  - { name: onSkip, type: "() => void" }
states: [default, error]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-overlay
  - --color-brand-primary
  - --color-text-primary
  - --color-text-muted
---

## What it is
The "Can we take your details?" consent step a table shows when its owner turned on *Ask for guest details*
(sprint 019 F3). A bottom sheet on phone, a centred card on larger screens. It collects **name and phone, both
optional**, explains *why*, and offers a clear **Skip**.

## When to use / not use
- Use when the guest menu reports the table collects guest details and none are stored yet.
- It is the richer, consent-based sibling of `GuestNameSheet` (name-only, non-dismissible). Use that one when a
  table only requires a name with no opt-out; use this when details are optional and the guest may skip.
- Don't bolt phone/skip onto `GuestNameSheet` — this is a separate composable on purpose.

## States
- **default** — empty or partially filled; both fields optional.
- **error** — an invalid phone shows an inline message under the fields; the name never errors (optional).

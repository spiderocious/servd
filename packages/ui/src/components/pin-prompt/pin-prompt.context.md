---
name: PinPrompt
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.4.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: title, type: string, default: "Enter your payout PIN" }
  - { name: description, type: string, default: "We ask for your PIN before money moves or payout settings change." }
  - { name: onSubmit, type: "(pin: string) => Promise<void>", default: undefined }
  - { name: onCancel, type: "() => void", default: undefined }
states: [idle, verifying, error]
depends_on: [Modal, Drawer, OtpInput, Button]
tokens:
  - --color-text-muted
---

## What it is

The single "Enter your PIN" dialog: a masked 4-digit input that submits on the fourth digit, inline errors (wrong
PIN, lockout), Cancel / Confirm. Centred dialog from `md` up, bottom sheet on phone. The PIN is cleared on close
and on every error.

## When to use

Behind `usePinGate` (owner app): run a protected action → if the API says a PIN is required, show this → exchange
the PIN for a one-time reference → retry. Screens never hold or send the PIN themselves.

---
name: GuestNameSheet
kind: component
status: stable
audience: [guest]
figma: TBD
since: 0.8.1
props:
  - { name: restaurantName, type: "string" }
  - { name: value, type: "string" }
  - { name: onChange, type: "(value: string) => void" }
  - { name: error, type: "string | null" }
  - { name: onSubmit, type: "() => void" }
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
The "What's your name?" gate shown on a table whose owner turned on *Ask for the guest's name before ordering*.
A bottom sheet on phone, a centred card on larger screens. **Not dismissible** — the guest has to enter a name.

## When to use / not use
- Use when the guest menu reports `requireGuestName` and no name is stored yet.
- Don't use for optional prompts (use `CallWaiterSheet`-style sheets with a close button).

## Props
`restaurantName` (named in the sentence), `value`/`onChange` (controlled), `error` (inline), `onSubmit`
(form submit / Enter).

## States
default, error (inline message under the field).

## Examples
```tsx
<GuestNameSheet restaurantName="Jollof Palace" value={name} onChange={setName} error={err} onSubmit={save} />
```

## Do / Don't
- ✅ Validate in the caller (trim, non-empty) and pass the message as `error`.
- ❌ Don't add a close button — it would let a guest skip a gate the owner required.

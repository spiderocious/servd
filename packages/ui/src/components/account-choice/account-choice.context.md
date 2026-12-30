---
name: AccountChoice
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.5.0
props:
  - { name: title, type: "string", default: undefined }
  - { name: subtitle, type: "string", default: undefined }
  - { name: mark, type: "ReactNode", default: undefined }
  - { name: selected, type: "boolean", default: undefined }
  - { name: disabled, type: "boolean", default: false }
  - { name: onSelect, type: "() => void", default: undefined }
  - { name: name, type: "string", default: 'account-choice' }
  - { name: className, type: "string", default: undefined }
states: [default, selected, disabled]
depends_on: [BankMark]
tokens:
  - --color-text
  - --color-text-muted
  - --color-brand
---

## What it is

A radio card for choosing a payout account: dot, bank mark, title and subtitle.

## When to use / not use

- **Use** in "Send to" lists. **Not** for generic options (use `OptionTiles`/`Radio`).

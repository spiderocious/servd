---
name: AmountField
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.5.0
props:
  - { name: value, type: "string", default: undefined }
  - { name: onChange, type: "(value: string) => void", default: undefined }
  - { name: symbol, type: "string", default: undefined }
  - { name: invalid, type: "boolean", default: false }
  - { name: id, type: "string", default: undefined }
  - { name: autoFocus, type: "boolean", default: undefined }
  - { name: className, type: "string", default: undefined }
states: [default, invalid]
depends_on: []
tokens:
  - --color-text
  - --color-text-muted
  - --color-brand
---

## What it is

A large money input with a fixed currency symbol and thousands separators.

## When to use / not use

- **Use** for a single prominent amount. **Not** for table-cell edits.

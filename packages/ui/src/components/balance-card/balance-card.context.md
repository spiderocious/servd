---
name: BalanceCard
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.5.0
props:
  - { name: label, type: "string", default: undefined }
  - { name: value, type: "string", default: undefined }
  - { name: hint, type: "string", default: undefined }
  - { name: action, type: "ReactNode", default: undefined }
  - { name: className, type: "string", default: undefined }
states: [default, "with action"]
depends_on: []
tokens:
  - --color-text
  - --color-text-muted
---

## What it is

A solid brand-colour balance tile: label, large value, optional hint and an action slot.

## When to use / not use

- **Use** for the single primary balance on Finance › Payouts. **Not** for ordinary KPIs (use `StatCard`).

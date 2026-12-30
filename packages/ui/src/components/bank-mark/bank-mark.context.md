---
name: BankMark
kind: component
status: stable
audience: [owner]
figma: https://www.figma.com/design/gjGVfmZju4aCYscmvtoOMX/Servd---MCP-enabled?node-id=6142-42085
since: 0.4.0
props:
  - { name: name, type: string, default: undefined }
  - { name: size, type: number, default: 32 }
  - { name: className, type: string, default: undefined }
states: [default]
depends_on: []
tokens: []
---

## What it is

A rounded square carrying a bank's two-letter initials on its brand colour — the leading mark of a payout
account row ("GT", "AB", "ZB"). Known banks get their brand colour; any other bank gets a stable colour
derived from its name. It is decorative (`aria-hidden`); the bank's name is always shown beside it.

## Example

```tsx
<BankMark name="Zenith Bank" />
```

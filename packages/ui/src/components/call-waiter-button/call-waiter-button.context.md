---
name: CallWaiterButton
kind: component
status: stable
audience: [guest]
figma: "Call waiter button" (2 variants · 2025:396, 6131:27980) — figma-sync
since: 0.1.0
props:
  - { name: onClick, type: "() => void", default: undefined }
states: [default]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-brand-primary-hover
  - --shadow-1
---

## What it is

The guest's "Call waiter" pill — a bell icon, brand fill, and a card shadow. A single fixed action.

## When to use / not use

- **Use** as the floating/primary call action on the guest menu.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `onClick` | `() => void` | — | Triggers the call. |

## States

`default`.

## Examples

```tsx
import { CallWaiterButton } from '@servd/ui'

<CallWaiterButton onClick={callWaiter} />
```

Call sites: `design-system-screen.tsx` (thin usage — old component is the contract).

## Do / Don't

- ✅ keep the label "Call waiter" (fixed brand copy).
- ❌ don't restyle the fill — it's the primary guest action color.

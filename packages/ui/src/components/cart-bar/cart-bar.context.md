---
name: CartBar
kind: component
status: stable
audience: [guest]
figma: TBD
since: 0.1.0
props:
  - { name: orderCount, type: number, default: undefined }
  - { name: onView, type: "() => void", default: undefined }
  - { name: onEdit, type: "() => void", default: undefined }
  - { name: onCheckout, type: "() => void", default: undefined }
states: [default, single, plural]
depends_on: []
tokens:
  - --color-brand-primary
  - --shadow-2
---

## What it is

The floating guest cart bar fixed to the bottom of the screen: an order count, view / edit icon
buttons, and a white Checkout pill. A dark pill bar in both themes.

## When to use / not use

- **Use** as the persistent cart affordance on the guest menu while items are in the cart.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `orderCount` | `number` | — | Shown as "{n} order(s)" (singular/plural handled). |
| `onView` / `onEdit` | `() => void` | — | The two icon buttons. |
| `onCheckout` | `() => void` | — | The Checkout pill. |

## States

`default` · `single` ("1 order") · `plural` ("n orders").

## Examples

```tsx
import { CartBar } from '@servd/ui'

<CartBar orderCount={3} onView={openCart} onEdit={editCart} onCheckout={checkout} />
```

Call sites: `design-system-screen.tsx` (thin usage — old component is the contract).

**Note:** the dark fill `bg-[#1c1c1e]` is a bespoke design constant (an intentionally dark floating bar
in both light and dark themes — not a token), kept exact.

## Do / Don't

- ✅ keep it fixed at the bottom; it's `position: fixed` with safe insets.
- ❌ don't theme the bar fill — the dark pill is intentional in both themes.

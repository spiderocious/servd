---
name: BillingCycleToggle
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.1.0
props:
  - { name: value, type: "'monthly' | 'quarterly' | 'annually'", default: undefined }
  - { name: onChange, type: "(value: 'monthly' | 'quarterly' | 'annually') => void", default: undefined }
states: [monthly, quarterly, annually]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-page-bg
  - --color-border-subtle
  - --color-text-muted
  - --color-text-primary
  - --color-positive-bg
  - --color-positive-fg
  - --radius-pill
---

## What it is

A three-option segmented control for the subscription billing cycle: **Monthly / Quarterly /
Annually**. The annual option carries a "2 months free" badge. The selected segment fills with brand.

## When to use / not use

- **Use** on the plans / subscription screen to switch pricing cadence.
- The option set and the "2 months free" copy are the product's current billing model — don't invent
  cycles; pricing per cycle is a backend concern.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `'monthly' \| 'quarterly' \| 'annually'` | — | Controlled selection. |
| `onChange` | `(value) => void` | — | Fires on segment click. |

## States

`monthly` · `quarterly` · `annually` (badge on annual).

## Examples

```tsx
import { BillingCycleToggle, type BillingCycle } from '@servd/ui'

const [cycle, setCycle] = useState<BillingCycle>('monthly')
<BillingCycleToggle value={cycle} onChange={setCycle} />
```

Call sites: `design-system-screen.tsx` (thin usage — old component is the contract).

## Do / Don't

- ✅ controlled `value` + `onChange`.
- ❌ don't change the option set or badge copy without a product/billing decision.

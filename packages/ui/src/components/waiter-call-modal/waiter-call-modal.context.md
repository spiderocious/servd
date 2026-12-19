---
name: WaiterCallModal
kind: component
status: stable
audience: [guest]
figma: TBD
since: 0.1.0
props:
  - { name: callState, type: "'finding' | 'on_the_way' | 'arrived'", default: undefined }
  - { name: reason, type: string, default: undefined }
  - { name: tableLabel, type: string, default: undefined }
  - { name: etaSeconds, type: number, default: "158" }
  - { name: etaTotalSeconds, type: number, default: "180" }
  - { name: steps, type: "WaiterCallStep[]", default: "DEFAULT_STEPS" }
  - { name: onCancel, type: "() => void", default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [finding, on_the_way, arrived]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-brand-primary
  - --color-brand-primary-muted
  - --color-positive-fg
  - --color-nav-item-active
  - --color-text-primary
  - --color-text-muted
---

## What it is

The guest "call a waiter" progress modal: a context chip (table + reason) with a close button, a 140px
ETA countdown ring (SVG track + progress arc), a state headline (`finding` / `on_the_way` / `arrived`),
a step timeline (done / active / pending), and a full-width cancel-request button.

## When to use / not use

- **Use** after a guest taps "Call waiter", to show live status until a waiter arrives.
- For a single timeline row elsewhere use `WaiterStatusStep`; for the trigger button use `CallWaiterButton`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `callState` | `'finding'\|'on_the_way'\|'arrived'` | — | Drives the headline. |
| `reason` | `string` | — | Appended to the chip after `·`. |
| `tableLabel` | `string` | — | Chip label; chip hides when both this and `reason` are unset. |
| `etaSeconds` | `number` | `158` | Current countdown value (mm:ss). |
| `etaTotalSeconds` | `number` | `180` | Denominator for the ring fill. |
| `steps` | `WaiterCallStep[]` | DEFAULT_STEPS | `{ label, subtitle?, state }`. Subtitles show only for done/active. |
| `onCancel` | `() => void` | — | Renders the cancel button when set. |
| `onClose` | `() => void` | — | Renders the close button when set. |
| `className` | `string` | — | Wrapper overrides. |

## Behavior

The ring fills `etaSeconds / etaTotalSeconds` (full → empty as time counts down); countdown ticking is
the screen's job. Ported from the old frontend `ui/components/waiter-call-modal.tsx`; same design +
behavior, Tailwind v4 shorthand. The chip base `#e4e4e1` → `bg-nav-item-active` (it is that token); its
hover `#d8d6d2` has no token equivalent, so it is kept exact and documented. The ring px geometry and
the bespoke drop shadow are preserved verbatim.

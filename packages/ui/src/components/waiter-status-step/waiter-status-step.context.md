---
name: WaiterStatusStep
kind: component
status: stable
audience: [waiter, guest]
figma: TBD
since: 0.1.0
props:
  - { name: label, type: string, default: undefined }
  - { name: subtitle, type: string, default: undefined }
  - { name: state, type: "'done' | 'active' | 'pending'", default: undefined }
states: [done, active, pending]
depends_on: []
tokens:
  - --color-positive-fg
  - --color-brand-primary
  - --color-brand-primary-muted
  - --color-border-subtle
  - --color-panel-bg
  - --color-text-primary
  - --color-text-muted
---

## What it is

A single step in a status timeline: a state dot (done = filled check, active = ring + inner dot,
pending = empty) with a label and an optional subtitle (shown only when `done`/`active`).

## When to use / not use

- **Use** stacked in a vertical timeline (call progress, order progress).
- For a nav item use `NavItem`; for a KPI use `StatCard`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | `string` | — | Step name. |
| `subtitle` | `string` | — | Shown only when `done` / `active`. |
| `state` | `done\|active\|pending` | — | Drives the dot + text treatment. |

## States

`done` (filled check) · `active` (ring + dot) · `pending` (muted).

## Examples

```tsx
import { WaiterStatusStep } from '@servd/ui'

<WaiterStatusStep label="Call received" subtitle="2:14 PM" state="done" />
<WaiterStatusStep label="On the way" subtitle="Ada" state="active" />
<WaiterStatusStep label="Resolved" state="pending" />
```

Call sites: `design-system-screen.tsx` (thin usage — old component is the contract).

## Do / Don't

- ✅ stack several to form the timeline; connect with a line in the parent if desired.
- ❌ don't pass a `subtitle` expecting it on a `pending` step — it's hidden there.

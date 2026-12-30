---
name: KitchenTicket
kind: component
status: stable
audience: [kitchen]
figma: "Kitchen ticket" (8 variants · 6006:2453, 2107:308, 6006:2384 …) — figma-sync
since: 0.1.0
props:
  - { name: tableNumber, type: "number | string", default: undefined }
  - { name: orderId, type: string, default: undefined }
  - { name: location, type: string, default: undefined }
  - { name: serverName, type: string, default: undefined }
  - { name: timerLabel, type: string, default: undefined }
  - { name: late, type: boolean, default: false }
  - { name: items, type: "TicketItem[]", default: undefined }
  - { name: allergyNote, type: string, default: undefined }
  - { name: status, type: "'new' | 'preparing' | 'ready'", default: "new" }
  - { name: onToggleItem, type: "(index: number) => void", default: undefined }
  - { name: onAction, type: "() => void", default: undefined }
  - { name: actionLabel, type: string, default: undefined }
  - { name: actionDisabled, type: boolean, default: false }
  - { name: footerSlot, type: ReactNode, default: undefined }
states: [new, preparing, ready, late]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-border-focus
  - --color-brand-primary
  - --color-brand-primary-muted
  - --color-brand-primary-hover
  - --color-positive-solid
  - --color-positive-bg
  - --color-positive-fg
  - --color-warning-solid
  - --color-warning-bg
  - --color-warning-fg
  - --color-negative-solid
  - --color-negative-bg
  - --color-negative-fg
  - --color-negative-border
  - --color-text-primary
  - --color-text-muted
---

## What it is

A kitchen order ticket: a status accent bar, a header (table / order / server), a checklist of items
(tap to mark done — strikethrough + a "done" label), an allergy note, an optional `footerSlot` (e.g. a
station picker), and a status-driven action button. Status drives the whole tone: `new` (brand),
`preparing` (warning), `ready` (positive), plus a `late` override (negative, 1.5px border).

## When to use / not use

- **Use** on the kitchen board / orders screens for each order.
- For the owner/front-of-house order view use `OrderCard`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tableNumber` / `orderId` | `number\|string` / `string` | — | Header. |
| `location` / `serverName` | `string` | — | Appended to the sub-header. |
| `timerLabel` | `string` | — | Timer pill (toned by status/late). |
| `late` | `boolean` | `false` | Negative accent + border. |
| `items` | `TicketItem[]` | — | `{ quantity, name, note?, done?, doneLabel? }`. |
| `allergyNote` | `string` | — | Warning callout. |
| `status` | `new\|preparing\|ready` | `new` | Tone + default action label. |
| `onToggleItem` | `(index) => void` | — | Enables the item checkboxes. |
| `onAction` / `actionLabel` / `actionDisabled` | — | — | Primary action; label defaults by status. |
| `footerSlot` | `ReactNode` | — | Content between items and the action. |

## States

`new` · `preparing` · `ready` (action disabled) · `late`.

## Examples

```tsx
import { KitchenTicket } from '@servd/ui'

<KitchenTicket
  tableNumber={12} orderId="ORD-2041" serverName="Ada" timerLabel="14:02" status="preparing"
  items={[{ quantity: 2, name: 'Jollof rice', done: true, doneLabel: '2m ago' },
          { quantity: 1, name: 'Suya', note: 'No pepper' }]}
  allergyNote="Allergy: peanuts"
  onToggleItem={toggle} onAction={markReady}
/>
```

**Compound decision:** single component, not compound — the live kitchen screens
(`kitchen-orders-screen.tsx`, `kitchen-orders-board-screen.tsx`) use it whole; no header/row/cell
sub-family exists. Call sites use it directly (it's the real contract, not a DS-only demo).

## Do / Don't

- ✅ pass `onToggleItem` to make the checklist interactive.
- ❌ don't rebuild the item checklist in a screen — use `items` + `onToggleItem`.

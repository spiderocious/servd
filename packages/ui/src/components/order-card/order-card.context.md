---
name: OrderCard
kind: component
status: stable
audience: [owner, kitchen]
figma: "Order card" (15 variants · 179:7283, 179:7332, 179:7385 …) — figma-sync
since: 0.1.0
props:
  - { name: tableNumber, type: "number | string", default: undefined }
  - { name: orderId, type: string, default: undefined }
  - { name: placedTime, type: string, default: undefined }
  - { name: meta, type: string, default: undefined }
  - { name: total, type: string, default: undefined }
  - { name: paymentStatus, type: "'unpaid' | 'paid'", default: "unpaid" }
  - { name: status, type: "'incoming' | 'preparing' | 'ready' | 'served' | 'over_time'", default: undefined }
  - { name: items, type: "OrderItem[]", default: "[]" }
  - { name: kitchenNote, type: string, default: undefined }
  - { name: timerLabel, type: string, default: undefined }
  - { name: size, type: "'default' | 'compact'", default: "default" }
  - { name: onPrimaryAction, type: "() => void", default: undefined }
  - { name: onSecondaryAction, type: "() => void", default: undefined }
  - { name: primaryActionLabel, type: string, default: undefined }
  - { name: secondaryActionLabel, type: string, default: undefined }
states: [incoming, preparing, ready, served, over_time, paid, compact]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-badge-bg
  - --color-kbd-bg
  - --color-paid-bg
  - --color-paid-fg
  - --color-brand-primary
  - --color-warning-bg
  - --color-warning-fg
  - --color-negative-bg
  - --color-negative-fg
  - --color-text-primary
  - --color-text-muted
---

## What it is

A full order card for the owner / front-of-house view: a header (table tile, order id + Paid badge,
placed/meta, total, and a status badge or timer), an indented item list with a kitchen note, an
over-time warning, and primary / secondary action buttons whose labels default by status.

## When to use / not use

- **Use** on the owner orders screen and order detail. For the kitchen board use `KitchenTicket`.
- Pass `size="compact"` to hide the item list (header + actions only).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tableNumber` / `orderId` | `number\|string` / `string` | — | Header. |
| `placedTime` / `meta` | `string` | — | Sub-header (`placedTime · meta`). |
| `total` | `string` | — | Pre-formatted. |
| `paymentStatus` | `unpaid\|paid` | `unpaid` | `paid` shows the Paid badge. |
| `status` | `incoming\|preparing\|ready\|served\|over_time` | — | Drives the status badge, actions, over-time border/warning. |
| `items` | `OrderItem[]` | `[]` | `{ quantity, name, options?, note?, price? }`. |
| `kitchenNote` | `string` | — | Note callout in the items section. |
| `timerLabel` | `string` | — | Replaces the status badge with a timer pill. |
| `size` | `default\|compact` | `default` | `compact` hides the item list. |
| `onPrimaryAction` / `onSecondaryAction` | `() => void` | — | Actions; labels default by status, overridable. |

## States

`incoming` · `preparing` · `ready` · `served` · `over_time` · `paid` · `compact`.

## Examples

```tsx
import { OrderCard } from '@servd/ui'

<OrderCard tableNumber={12} orderId="ORD-2041" placedTime="Placed 7:34 PM" meta="5 items"
           total="₦18,500.00" paymentStatus="paid" status="preparing" timerLabel="14 mins left"
           items={[{ quantity: 2, name: 'Catfish peppersoup', options: 'Large', price: '₦11,000.00' }]}
           kitchenNote="No onions, please." onPrimaryAction={markReady} onSecondaryAction={addTime} />
```

**Compound decision:** single component (not compound) — both the DS screen and the owner-orders
screen use it whole; no header/row/cell sub-family exists.

**Scope / open flag:** a *richer* local OrderCard in `owner/screen/owner-orders-screen.tsx` takes an
`OrderView` object with cash/void actions (`onCollectCash`, `onVoid`) and "Paused · N min over" pills.
That's the same class of shared-vs-rich split as StatCard/CallCard; per the user's cards-milestone
decision (separate components), it's deferred to the screen port — Agent 2 keeps it local. This card
is the shared contract (used by `design-system-screen.tsx`).

**Note:** the status-badge palette (New order / On time / Passed / Ready / Served) uses bespoke hexes
with no exact token equivalent, kept exact to match the old frontend; that one spot does not theme in
dark. Everything else is token shorthands (table tile `badge-bg`, qty chip `kbd-bg`, Paid `paid-*`,
kitchen note `page`).

## Do / Don't

- ✅ pre-format `total` / item prices; pass `timerLabel` for the live countdown.
- ❌ don't add cash/void here — that's the owner-orders local card's concern until the split is ported.

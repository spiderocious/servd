---
name: OrderProgressCard
kind: component
status: stable
audience: [guest]
figma: 105:21633
since: 0.9.0
props:
  - { name: orders, type: "OrderProgressOrder[]", default: undefined }
  - { name: activeId, type: string, default: undefined }
  - { name: onSelect, type: "(id: string) => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [single order, several orders (tabs), step done, step active, step pending, with action]
depends_on: []
tokens: [--color-border-subtle, --color-page-bg, --color-positive-solid, --color-brand-primary, --color-brand-primary-muted, --color-text-primary, --color-text-muted, --font-display]
---

## What it is
The "Order in progress" card inside the basket: a segmented control of the guest's orders and, for the
selected order, a vertical timeline (green check = done, dashed ring = current/upcoming) with an optional
action ("Pay now") or status note ("Paid").

## Props
`orders` (`OrderProgressOrder`: id, label, steps[{title, detail, state}], action, note), `activeId`, `onSelect`.
Tabs only show when there is more than one order.

## States
single · several (tabs) · step done/active/pending · with action.

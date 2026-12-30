---
name: CallCard
kind: component
status: stable
audience: [waiter, kitchen]
figma: "Call card" (5 variants · 6006:2025, 2105:30, 2105:52 …) — figma-sync
since: 0.1.0
props:
  - { name: tableNumber, type: "number | string", default: undefined }
  - { name: tableCaption, type: "string | null", default: "TABLE" }
  - { name: reason, type: string, default: undefined }
  - { name: location, type: string, default: undefined }
  - { name: note, type: string, default: undefined }
  - { name: timer, type: string, default: undefined }
  - { name: onAccept, type: "() => void", default: undefined }
  - { name: onPass, type: "() => void", default: undefined }
  - { name: accepting, type: boolean, default: false }
states: [default, with-timer, with-note, accepting]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-warning-bg
  - --color-warning-fg
  - --color-kbd-bg
  - --color-brand-primary
  - --color-brand-primary-hover
  - --color-text-primary
  - --color-text-muted
---

## What it is

A waiter "call" card: a table tile, the call reason + location, an optional timer pill and guest note,
and Pass / Accept actions. Models the **waiting → accept/pass** slice of the call lifecycle.

## When to use / not use

- **Use** to list incoming waiter calls where the action is accept or pass.
- **See the scope note** — the live waiter screen uses a richer 3-state card; this one models waiting.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tableNumber` | `number \| string` | — | Shown in the tile. |
| `tableCaption` | `string \| null` | `"TABLE"` | Caption above the value; `null` hides it (use with a short tag such as `T8`). |
| `reason` | `string` | — | Primary line. |
| `location` | `string` | — | Secondary line. |
| `note` | `string` | — | Guest note bubble. |
| `timer` | `string` | — | Elapsed-time pill. |
| `onAccept` / `onPass` | `() => void` | — | Actions (each renders only when passed). |
| `accepting` | `boolean` | `false` | Disables Accept while in flight. |

## States

`default` · `with-timer` · `with-note` · `accepting`.

## Examples

```tsx
import { CallCard } from '@servd/ui'

<CallCard tableNumber={12} reason="Water refill" location="Patio" timer="0:38"
          onAccept={accept} onPass={pass} />
```

**Scope:** shared contract only. The live waiter calls screen
(`waiter/screen/waiter-calls-screen.tsx`) uses a *richer* 3-state card — waiting / accepted ("mine",
brand border + whole-card open overlay, "Call for help" / "Mark as done") / done (dimmed, "Done in …"
/ "Cancelled") with a tone-driven tile and status-aware timer. That richer variant is deferred to the
screen port per the user's cards-milestone decision (separate components, not a shared expand) —
Agent 2 keeps it local. Call site of THIS card: `design-system-screen.tsx`. (The hardcoded-hex →
`bg-kbd-bg` dark-mode fix is retained.)

## Do / Don't

- ✅ use for the accept/pass case.
- ❌ don't force the accepted/done states into this card — they're a separate component.

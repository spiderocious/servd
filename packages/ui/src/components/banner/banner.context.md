---
name: Banner
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: "Promo banner" (2 variants · 176:7133, 2003:8040) — figma-sync
since: 0.1.0
props:
  - { name: type, type: "'info'|'positive'|'warning'|'negative'", default: "info" }
  - { name: message, type: ReactNode, default: undefined }
  - { name: linkLabel, type: string, default: undefined }
  - { name: onLinkClick, type: "() => void", default: undefined }
states: [info, positive, warning, negative, with-link]
depends_on: []
tokens:
  - --color-info-bg
  - --color-info-fg
  - --color-info-border
  - --color-positive-bg
  - --color-positive-fg
  - --color-positive-border
  - --color-warning-bg
  - --color-warning-fg
  - --color-warning-border
  - --color-negative-bg
  - --color-negative-fg
  - --color-negative-border
  - --radius-input
---

## What it is

A full-width inline status message (`role="alert"`) with a leading status icon, a message, and an
optional trailing action link. Four types, each tinted with its status color and matching icon.

## When to use / not use

- **Use** to surface a persistent, contextual notice at the top of a section or screen (e.g. "Trial
  ends in 3 days", "Payout failed").
- **Use** `Badge` for a compact inline tag, `Toast` for a transient auto-dismissing notification,
  and inline field errors for form validation.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `info\|positive\|warning\|negative` | `info` | Color + icon. |
| `message` | `ReactNode` | — | The notice text (required). |
| `linkLabel` | `string` | — | Trailing action label; renders a button. |
| `onLinkClick` | `() => void` | — | Click handler for the action. |

## States

One per `type`: `info` · `positive` · `warning` · `negative`; plus `with-link` (trailing action).

## Examples

```tsx
import { Banner } from '@servd/ui'

<Banner type="warning" message="Your trial ends in 3 days." linkLabel="Upgrade" onLinkClick={goUpgrade} />
<Banner type="negative" message="Last payout failed." />
```

Call site: `design-system-screen.tsx` (all four types + linkLabel).

## Do / Don't

- ✅ `<Banner type="info" message="…" />`
- ❌ a hand-rolled `<div role="alert" className="bg-blue-50 …">` in a screen — use `Banner`.

---
name: Badge
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: "Status Chips" (1 variant · 99:19309) — figma-sync
since: 0.1.0
props:
  - { name: variant, type: "'default'|'positive'|'warning'|'negative'|'info'|'brand'", default: "default" }
  - { name: dot, type: boolean, default: false }
  - { name: size, type: "'sm' | 'md'", default: "md" }
states: [default, positive, warning, negative, info, brand]
depends_on: []
tokens:
  - --color-page-bg
  - --color-text-muted
  - --color-border-subtle
  - --color-positive-bg
  - --color-positive-fg
  - --color-positive-border
  - --color-warning-bg
  - --color-warning-fg
  - --color-warning-border
  - --color-negative-bg
  - --color-negative-fg
  - --color-negative-border
  - --color-info-bg
  - --color-info-fg
  - --color-info-border
  - --color-brand-primary-muted
  - --color-brand-primary
  - --radius-pill
---

## What it is

A small pill that labels a status or category — "Paid", "Preparing", "New". Six color variants
(default + the four status colors + brand) and two sizes. Inline, so it sits beside text.

## When to use / not use

- **Use** for a short status/category label attached to a row, card, or title.
- **Use** `Banner` for a full-width message block; `Badge` is a compact inline tag.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `default\|positive\|warning\|negative\|info\|brand` | `default` | Color scheme (fg/bg/border tinted together). |
| `size` | `'sm' \| 'md'` | `md` | `md` = 12px text; `sm` = 11px. |
| `dot` | `boolean` | `false` | Leading status dot in the variant's colour. |

Plus native `<span>` attributes via `...rest`.

## States

One per `variant`: `default` (neutral) · `positive` · `warning` · `negative` · `info` · `brand`.

## Examples

```tsx
import { Badge } from '@servd/ui'

<Badge variant="positive">Paid</Badge>
<Badge variant="warning" size="sm">Preparing</Badge>
<Badge variant="brand">New</Badge>
```

Call site: `design-system-screen.tsx` exercises every variant + `size="sm"`. Status tags across
order/ticket/report screens.

## Do / Don't

- ✅ `<Badge variant="positive">Paid</Badge>`
- ❌ `<span className="rounded-full bg-green-100 text-green-700 …">` in a screen — use `Badge`.

## Status-tone coverage (RFC #6 §3.1 verify)

The extraction asked whether the six variants cover the real table/menu status set. They do — no new
tones needed (confirmed, not duplicated):

| Status (frontend) | variant |
|---|---|
| Ordering / Active / Paid / Available | `positive` |
| Free / Draft / default | `default` |
| Paused / Preparing / Pending | `warning` |
| Sold-out / Declined / Hidden | `negative` |
| Info / scheduled | `info` |
| New | `brand` |

Port maps the old bespoke status-pill hexes (PF-01/PF-06) onto these variants.

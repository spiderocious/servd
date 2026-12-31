---
name: EmptyPanel
kind: component
status: beta
audience: [owner]
figma: 6327:117911
since: 0.1.0
props:
  - { name: illustration, type: ReactNode, default: undefined }
  - { name: title, type: string, default: undefined }
  - { name: message, type: ReactNode, default: undefined }
  - { name: action, type: ReactNode, default: undefined }
  - { name: footnote, type: ReactNode, default: undefined }
  - { name: className, type: string, default: undefined }
states: [default]
depends_on: []
tokens: [--color-surface-sunken, --color-border-cool, --color-text, --color-text-muted]
---

## What it is
The large, illustrated first-run empty state: a bordered card on the cool `surface-sunken` fill with a
centered illustration, a 20px title, a 15px body capped to a readable measure, an optional primary CTA,
and an optional footnote.

## When to use / not use
- Use for a **page/section first-run empty** the user is meant to act on (e.g. Customers before any
  guest has shared details → "Go to Tables & QR").
- Do not use for the compact empty on a `QueryState` empty arm inside a smaller slot — that's
  `EmptyState`, which has no illustration or footnote.

## Props
- `illustration` — the glyph/SVG at the top (caller supplies it, e.g. a feature illustration).
- `title` — the headline.
- `message` — the supporting paragraph (centered, max 520px).
- `action` — optional CTA, usually a `Button`.
- `footnote` — optional quiet line below the action.

## States
- `default` — the only state; it is itself the empty representation of its host.

## Examples
```tsx
import { EmptyPanel, Button } from '@servd/ui'

<EmptyPanel
  illustration={<CustomersEmptyIcon />}
  title="No customer details yet"
  message="Customers show up here once you ask guests for their name and phone number when they order."
  action={<Button weight="medium" onClick={goToTables}>Go to Tables & QR</Button>}
  footnote="You can turn it off again at any time. Saved details stay until you delete them."
/>
```

## Do / Don't
- ✅ Pass a real illustration element and keep the copy in the caller.
- ❌ Rebuild this card with raw Tailwind in a screen — compose `EmptyPanel` instead.

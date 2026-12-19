---
name: Box
kind: layout
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: as, type: ElementType, default: "div" }
  - { name: p, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: px, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: py, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: pt, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: pr, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: pb, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: pl, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: m, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: mx, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: my, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: mt, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: mr, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: mb, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: ml, type: "1|2|3|4|5|6|8|10|12|16", default: undefined }
  - { name: radius, type: "'input'|'card'|'drawer'|'pill'", default: undefined }
  - { name: bg, type: BgToken, default: undefined }
  - { name: border, type: BorderToken, default: undefined }
  - { name: color, type: ColorToken, default: undefined }
  - { name: w, type: SizeKey, default: undefined }
  - { name: h, type: SizeKey, default: undefined }
  - { name: maxW, type: MaxWKey, default: undefined }
states: [default]
depends_on: []
tokens:
  - --space-1
  - --space-2
  - --space-3
  - --space-4
  - --space-5
  - --space-6
  - --space-8
  - --space-10
  - --space-12
  - --space-16
  - --radius-input
  - --radius-card
  - --radius-drawer
  - --radius-pill
  - --color-page-bg
  - --color-panel-bg
  - --color-brand-primary
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
---

## What it is

The primitive box, and the design system's single **styling escape hatch**. Every other layout
primitive (`Flex`, `Stack`, `Row`, `Grid`, `Spacer`, `Center`) is a thinner wrapper over the same
idea. `Box` renders one element with **token-only** style props — spacing on the 4pt grid, the four
design radii, and theme color/border tokens. It is how a screen gets padding, a surface, or a
rounded panel without ever writing a Tailwind class.

## When to use / not use

- **Use** for a surface/panel/wrapper that needs padding, a background, a radius, or a border —
  e.g. a card body, a section wrapper, a padded container.
- **Use** `as` to keep semantics (`as="section"`, `as="ul"`, `as="article"`).
- **Do not** reach past the props into raw Tailwind. If you need a value the props don't offer,
  that's a signal the token set is missing something — raise it, don't hand-roll `className`.
- For **row/column flow**, prefer `Flex`/`Stack`/`Row` (they compose `Box` semantics with flex).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `as` | `ElementType` | `div` | Render a different element while keeping the same props. |
| `p` / `px` / `py` / `pt pr pb pl` | spacing key | — | Padding; keys `1,2,3,4,5,6,8,10,12,16` → `--space-*` (4pt grid). |
| `m` / `mx` / `my` / `mt mr mb ml` | spacing key | — | Margin; same keys. |
| `radius` | `'input' \| 'card' \| 'drawer' \| 'pill'` | — | One of the four design radii. |
| `bg` | background token | — | e.g. `page`, `panel`, `brand`, `*-bg`. Never a raw color. |
| `border` | border token | — | `border` / `border-strong` / `border-focus` (sets border + color). |
| `color` | text token | — | `text`, `text-muted`, `text-danger`, … |
| `w` / `h` | size key | — | `full`, `screen`, `auto`, `fit`, or a spacing key. |
| `maxW` | max-width key | — | `xs…2xl`, `full`, `none`. |

Plus native attributes of the rendered element via `...rest`. `className` is forwarded (escape
hatch), but screens must not put raw utilities there.

## States

`default` — Box is purely structural; it has no interactive states of its own.

## Examples

```tsx
import { Box } from '@servd/ui'

// A padded white panel with a card radius and subtle border
<Box bg="panel" radius="card" border="border" p={5}>…</Box>

// A semantic section, centered max-width container
<Box as="section" maxW="lg" mx={6} py={8}>…</Box>
```

Derived from the many raw wrappers in `frontend/src/**` that hand-rolled
`className="bg-white rounded-2xl border p-5"` — those are exactly what `Box` replaces.

## Do / Don't

- ✅ `<Box bg="panel" radius="card" p={5}>`
- ✅ `<Box as="ul" py={2}>`
- ❌ `<Box className="bg-white rounded-2xl p-[18px]">` — raw Tailwind / arbitrary px defeats the layer.
- ❌ `<div className="…">` in a screen — use `Box` (or a component) instead.

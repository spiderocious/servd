---
name: ColorSwatch
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.3.0
props:
  - { name: colors, type: "string[]", default: undefined }
  - { name: value, type: string, default: undefined }
  - { name: onChange, type: "(color: string) => void", default: undefined }
  - { name: size, type: "'sm' | 'md'", default: "md" }
  - { name: label, type: string, default: undefined }
  - { name: className, type: string, default: undefined }
states: [default, selected, hover]
depends_on: []
tokens:
  - --color-border-focus
---

## What it is

A row of selectable color swatches. Built from the QR brand-color picker in `view-qr-drawer.tsx`
(`SWATCHES`). `role="radiogroup"`; the selected swatch shows a check + focus ring.

## When to use / not use

- **Use** to pick a brand/accent color from a fixed palette (QR code color, label color).
- **Do not** use for a full color picker (hue/alpha) — this is a small fixed palette.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `colors` | `string[]` | — | CSS color strings (the brand palette — data, not tokens). |
| `value` | `string` | — | Selected color. |
| `onChange` | `(color) => void` | — | Selection callback. |
| `size` | `'sm' \| 'md'` | `md` | Swatch size (24 / 32 px). |
| `label` | `string` | — | `aria-label` for the group. |

## Behavior

- The swatch fills are **arbitrary CSS colors** (consumer brand palette), applied via inline `style` —
  the sanctioned exception to token-only, because these are data values, not design-system colors. The
  check mark + focus ring use tokens.
- Selected swatch: check + `ring-border-focus`; others scale slightly on hover.

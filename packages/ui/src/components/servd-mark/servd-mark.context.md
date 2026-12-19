---
name: ServdMark
kind: component
status: beta
audience: [owner, kitchen, waiter, guest, admin]
figma: 2187:14627
since: 0.3.4
props:
  - { name: variant, type: "'symbol' | 'tile'", default: "'symbol'" }
  - { name: size, type: number, default: 28 }
  - { name: className, type: string, default: undefined }
  - { name: title, type: string, default: undefined }
states: [default]
depends_on: []
tokens: [--color-brand]
---

## What it is
The Servd brand symbol — the authoritative three-part glyph (orange dot + two navy arcs), shared verbatim
with the marketing site (`landing-page/public/brand/servd-symbol.svg`). The single source for the Servd
brand mark in-product.

## When to use / not use
- Use wherever the **Servd** brand appears in-product: wizard chrome (Create-a-menu lockup), splash, an
  empty-state brand flourish. `variant="tile"` is the favicon / app-icon lockup (white glyph on a navy
  tile).
- Do **not** use it for a *restaurant's* own logo — that is the restaurant's initial on a brand tile
  (the sidebar restaurant switcher), a different concept.

## Props
- `variant` — `symbol` (bare glyph, arcs inherit brand navy) or `tile` (glyph on a rounded navy tile,
  white arcs).
- `size` — square size in px (the glyph keeps its 19×24 ratio; the tile is `size`×`size`).
- `title` — accessible label; omit to render the mark decorative (`aria-hidden`).

## States
Default only — it is a static mark.

## Accessibility
With `title` it is `role="img"` + `<title>`; without, it is `aria-hidden` so a nearby wordmark carries
the name.

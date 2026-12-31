---
name: ServdWordmark
kind: component
status: beta
audience: [owner, partner]
figma: 6238:17939
since: 0.9.0
props:
  - { name: height, type: number, default: 24 }
  - { name: className, type: string, default: undefined }
  - { name: title, type: string, default: undefined }
states: [default]
depends_on: []
tokens: [--color-brand]
---

## What it is
The full Servd **wordmark lockup** — the brand glyph (orange dot + two navy arcs) plus the "servd"
wordmark — used at the top of the auth / onboarding chrome (login, sign-up, the onboarding wizard).
Paths are the authoritative lockup from `landing-page/public/brand/servd-lockup.svg`.

## When to use / not use
- Use in **logged-out / onboarding chrome** where the design shows the full "servd" lockup (the auth
  shell and wizard header).
- For the glyph alone (app icon, favicon, the in-app shell rail), use `ServdMark`.

## Props
- `height` — rendered height in px; width follows the 104×24 ratio.
- `title` — accessible label; omit to render it decorative (`aria-hidden`).

## States
Default only — a static mark. The navy glyph + wordmark take `--color-brand`; the dot stays brand
orange.

## Accessibility
With `title` it is `role="img"` + `<title>`; without, it is `aria-hidden`.

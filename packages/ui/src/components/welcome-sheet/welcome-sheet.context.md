---
name: WelcomeSheet
kind: component
status: stable
audience: [guest]
figma: 6244:107304, 6244:109286
since: 0.1.0
props:
  - { name: restaurantName, type: string, default: undefined }
  - { name: description, type: string, default: "Browse, order and pay from your table." }
  - { name: tableName, type: string, default: undefined }
  - { name: address, type: string, default: undefined }
  - { name: onContinue, type: "() => void", default: undefined }
states: [table + address, address only, table only, no location, light, dark]
depends_on: []
tokens: [--welcome-scrim, --welcome-card, --welcome-title, --welcome-body, --welcome-box, --welcome-pin-bg, --welcome-pin, --welcome-cta, --welcome-cta-hover, --welcome-cta-fg, --font-display]
---

## What it is
The guest welcome shown after a QR scan (Figma page "Customer updates": 6244:107304 light, 6244:109286 dark):
a static peppersoup hero illustration (450×280, edge to edge), "Welcome to / {restaurant}" in the display
face (42px, 36px on phone), intro copy, a grey location box ("You're at {table}" + branch address, blue pin
circle) and a 56px "See the menu" pill. A 450px centred card over a blurred scrim at md+, a bottom sheet on
phone; the hero scales with the sheet's width (450:280).

## Palette
The card owns a scoped palette (`--welcome-*` in `tokens/theme.css`, utilities `bg-welcome-card`,
`text-welcome-title`, …). The dark card's colours (#141414 card, #8ea6f0 button with dark text) exist
nowhere else in the design, so they are not in the shared tokens. Scrim: #222 at 16% (light), black at 60%
(dark), 8px blur.

## Illustration
`welcome-hero-light.svg` / `welcome-hero-dark.svg` — the Figma export run through svgo (≈257 KB, ≈67 KB
gzipped; same shapes, 7 colours differ). Loaded as files (`?url`), not inlined into JS; only the active
theme's image is fetched (`dark:` follows `[data-theme]`).

## Props
`restaurantName`; optional `description`; `tableName` and `address` drive the location box — with a table
it reads "You're at {table}" over the address, with only an address the address leads, with neither the box
hides; `onContinue`.

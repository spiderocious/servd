---
name: WelcomeSheet
kind: component
status: stable
audience: [guest]
figma: TBD
since: 0.1.0
props:
  - { name: restaurantName, type: string, default: undefined }
  - { name: description, type: string, default: "intro copy" }
  - { name: locationName, type: string, default: undefined }
  - { name: locationAddress, type: string, default: undefined }
  - { name: onContinue, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [default, "with location"]
depends_on: [Button]
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-brand-primary
  - --color-text-primary
  - --color-text-muted
---

## What it is

The guest welcome bottom-sheet panel: a decorative bowl, a `font-display` uppercase
"Welcome to the {restaurant}" title, intro copy, an optional location block (MapPin + address), and a
full-width Continue button. It is **panel content only** — host it inside a `Drawer`.

## When to use / not use

- **Use** as the first thing a guest sees after scanning a table QR.
- For the item sheet use `ItemDetailSheet`; for a generic modal shell use `Modal` / `Drawer`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `restaurantName` | `string` | — | Interpolated into the title. |
| `description` | `string` | intro copy | Body paragraph. |
| `locationName` | `string` | — | When set, shows the "Your current location" label above the address. |
| `locationAddress` | `string` | — | The whole location block renders only when this is set. |
| `onContinue` | `() => void` | — | Continue button handler. |
| `className` | `string` | — | Wrapper overrides. |

## Behavior

Ported from the old frontend `ui/components/welcome-sheet.tsx`; same design + behavior, Tailwind v4
shorthand, inline `font-family` style replaced by the `font-display` utility. The bowl is a decorative
placeholder (no bundled asset).

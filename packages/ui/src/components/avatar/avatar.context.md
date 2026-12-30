---
name: Avatar
kind: component
status: stable
audience: [owner, waiter, admin]
figma: "Branch avatar" (4 variants · 159:6289, 159:6287, 159:6283 …) — figma-sync
since: 0.3.0
props:
  - { name: name, type: string, default: undefined }
  - { name: src, type: string, default: undefined }
  - { name: size, type: "'sm' | 'md' | 'lg'", default: "md" }
  - { name: tone, type: "'brand' | 'green' | 'pink' | 'neutral'", default: "brand" }
  - { name: className, type: string, default: undefined }
states: [photo, initials, "fallback glyph (no name/photo)"]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-brand-primary-muted
  - --color-paid-bg
  - --color-paid-fg
  - --color-w-pink-bg
  - --color-w-pink-fg
  - --color-kbd-bg
  - --color-text-muted
---

## What it is

A circular account/user mark: a photo when `src` loads, otherwise initials from `name` on a toned
background, otherwise a neutral person glyph. Generalized from the waiter `WaiterAvatar`
(`waiter-shell.tsx:176`) so the owner account menu and the waiter header share one component. Exports
`initialsOf(name)` too (first + last initial).

## When to use / not use

- **Use** for a person/account/business mark: owner account menu, waiter header, staff lists.
- **Do not** use for a product/menu-item thumbnail (that's an app-local `Thumb`/image), or for a generic
  decorative icon.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | `string` | — | Derives initials + image `alt`. |
| `src` | `string` | — | Photo URL; falls back to initials on absence or load error. |
| `size` | `'sm' \| 'md' \| 'lg'` | `md` | 32 / 40 / 64 px. |
| `tone` | `'brand' \| 'green' \| 'pink' \| 'neutral'` | `brand` | Initials-fallback color. |

## Behavior

- Image load failure flips to the initials fallback (stateful `onError`).
- No name + no photo → a neutral person glyph with an `aria-label` (`name` or "User").
- Sizes map to the old 32/40/64 scale with matching initial text sizes; token-only colors.

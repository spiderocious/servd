---
name: Thumbnail
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.3.3
props:
  - { name: src, type: "string | null", default: undefined }
  - { name: alt, type: string, default: "''" }
  - { name: size, type: "'sm' | 'md' | 'lg'", default: "md" }
  - { name: placeholder, type: ReactNode, default: "a generic image glyph" }
  - { name: className, type: string, default: undefined }
states: [photo, "placeholder (no/failed image)"]
depends_on: []
tokens:
  - --color-kbd-bg
  - --color-text-muted
---

## What it is

A small rounded-square image tile with a muted placeholder fallback, for list rows that show a little
picture of a thing — a dish or a category in the owner menu tables. Ported from the hand-rolled `Thumb`
in `owner-menu-group-screen.tsx:149` (40px `rounded-[8px]`, off-white placeholder with a centered bowl,
`object-cover` photo).

## When to use / not use

- **Use** for a product/menu-item/category thumbnail in a table or list row.
- **Do not** use for a person/account/business mark — that's `Avatar` (circular, identity + initials).
  Thumbnail is square and content, not identity; the two stay separate on purpose (this supersedes the
  "app-local `Thumb`" note in `Avatar`'s context — the screen-lint bans Tailwind in app widgets too, so
  the tile is a library component).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `src` | `string \| null` | — | Image URL; falls back to the placeholder on absence or load error. |
| `alt` | `string` | `''` | Image description; `''` for a purely decorative tile. |
| `size` | `'sm' \| 'md' \| 'lg'` | `md` | 32 / 40 / 56 px. |
| `placeholder` | `ReactNode` | generic glyph | Fallback content (e.g. a bowl icon for a dish). |

## Behavior

- Image load failure flips to the placeholder (stateful `onError`), same mechanism as `Avatar`.
- Token-only colors (`kbd-bg` surface, `text-muted` glyph); the 8px corner matches the original rows.

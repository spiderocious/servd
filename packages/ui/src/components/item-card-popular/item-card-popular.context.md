---
name: ItemCardPopular
kind: component
status: stable
audience: [guest]
figma: TBD
since: 0.1.0
props:
  - { name: name, type: string, default: undefined }
  - { name: price, type: string, default: undefined }
  - { name: prepTime, type: string, default: undefined }
  - { name: imageUrl, type: string, default: undefined }
  - { name: onClick, type: "() => void", default: undefined }
states: [default, with-image, with-prep-time]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --font-display
  - --radius-card
---

## What it is

The wider "popular item" card: a 4:3 image (or a fork/plate placeholder) with a display-font,
uppercase name and a `price · prep-time` line.

## When to use / not use

- **Use** for a featured/popular item carousel on the guest menu.
- For a compact grid tile use `ItemCardGrid`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | `string` | — | Rendered in the display font, uppercase. |
| `price` | `string` | — | Pre-formatted. |
| `prepTime` | `string` | — | e.g. `15 min`; shown with a clock icon. |
| `imageUrl` | `string` | — | Placeholder shown when absent. |
| `onClick` | `() => void` | — | The card is a button. |

## States

`default` (placeholder) · `with-image` · `with-prep-time`.

## Examples

```tsx
import { ItemCardPopular } from '@servd/ui'

<ItemCardPopular name="Suya Platter" price="₦4,500" prepTime="15 min" onClick={open} />
```

Call sites: `design-system-screen.tsx` (thin usage — old component is the contract).

## Do / Don't

- ✅ keep the display-font uppercase treatment (part of the brand look).
- ❌ don't pass a lowercase/styled name expecting it to override the uppercase.

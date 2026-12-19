---
name: Text
kind: primitive
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.3.2
props:
  - { name: as, type: ElementType, default: "p" }
  - { name: size, type: "'xs' | 'body-sm' | 'sm' | 'body-lg' | 'base' | 'lg' | 'xl' | 'stat' | '2xl' | 'heading' | 'display'", default: "base" }
  - { name: weight, type: "'normal' | 'medium' | 'semibold' | 'bold'", default: "normal" }
  - { name: tone, type: ColorToken, default: "text" }
  - { name: align, type: "'start' | 'center' | 'end'", default: undefined }
  - { name: truncate, type: boolean, default: false }
states: [default, truncate]
depends_on: []
tokens:
  - --color-text
  - --color-text-secondary
  - --color-text-muted
  - --color-text-disabled
  - --color-text-danger
  - --color-text-link
---

# Text

The typography primitive. **Every piece of text in a screen goes through `Text`** so screens never
reach for raw `text-sm` / `font-medium` / `text-text-muted` utilities — the `no-tailwind-in-screens`
rule covers text, not just layout.

- **Use** for any run of text: labels, values, paragraphs, headings (`as="h1"` + `size="display"`).
- **Token-only:** `size`/`weight`/`align` map to the type scale; `tone` reuses the shared `ColorToken`
  text tokens (`text`, `text-muted`, `text-danger`, …). No raw color, ever.
- **`display`** is the large page-title size — the body font (Geist) at 44px/52px, tracking -2.5% —
  for owner/staff page headers. (It is NOT the condensed Staatliches `--font-display`, which is
  customer-menu-only; pair it with `weight="medium"`.)
- **`truncate`** clamps to one line with an ellipsis (pair with a constrained width).

Renders a `<p>` by default; pass `as` for a `span` (inline), a heading (`h1`–`h6`), or a `label`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `as` | `ElementType` | `p` | The element to render. |
| `size` | `'xs' \| 'body-sm' \| 'sm' \| 'body-lg' \| 'base' \| 'lg' \| 'xl' \| 'stat' \| '2xl' \| 'heading' \| 'display'` | `base` | Servd type ramp (px): `xs` 12 · `body-sm` 13 · `sm` 14 · `body-lg` 15 · `base` 16 · `lg` 18 · `xl` 20 · `stat` 30 · `2xl` 24 · `heading` 34 · `display` 44/52 page title (body font). |
| `weight` | `'normal' \| 'medium' \| 'semibold' \| 'bold'` | `normal` | Font weight. |
| `tone` | `ColorToken` | `text` | Theme text color token. |
| `align` | `'start' \| 'center' \| 'end'` | — | Text alignment. |
| `truncate` | `boolean` | `false` | Single-line ellipsis. |

Built during the owner screen port: the design system shipped layout primitives + components but no
typography primitive, which made zero-Tailwind text impossible. `Text` closes that gap for the whole
port.

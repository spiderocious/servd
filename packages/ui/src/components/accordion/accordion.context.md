---
name: Accordion
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.3.0
props:
  - { name: children, type: ReactNode, default: undefined }
  - { name: className, type: string, default: undefined }
states: [collapsed, expanded, disabled]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
---

## What it is

An expand/collapse panel. `Accordion` is a thin stacking wrapper; `AccordionItem` is one panel — a header
button (`aria-expanded` + `aria-controls`) that toggles a body region with a height transition and a
rotating chevron. Built from the `ExpandedItem` / `CollapsedItem` menu-variant rows in
`owner-menu-add-manual-screen.tsx:378`.

## When to use / not use

- **Use** for collapsible sections: menu-variant editors, settings groups, FAQ, the ai-snap review's
  per-item editors.
- **Do not** use for navigation, for a disclosure that should be a `Menu`/popover, or for tabbed content
  (use `Tabs`). For a single always-open card, just use `Card`/`Box`.

## Props

### `AccordionItem`
| Prop | Type | Default | Notes |
|---|---|---|---|
| `header` | `ReactNode` | — | Always-visible, clickable header content. |
| `open` | `boolean` | — | Controlled expanded state. |
| `onToggle` | `() => void` | — | Toggle request. |
| `headerExtra` | `ReactNode` | — | Trailing header content before the chevron (e.g. a `Badge`). |
| `children` | `ReactNode` | — | The collapsible body. |
| `disabled` | `boolean` | `false` | Non-interactive, dimmed. |

### `Accordion`
| Prop | Type | Default | Notes |
|---|---|---|---|
| `children` | `ReactNode` | — | The `AccordionItem`s. |

## Behavior

- **Controlled** per item — the consumer owns each `open`/`onToggle`, so single-open (close others on
  open) vs multi-open is the consumer's policy, not baked in.
- The height transition uses a `grid-template-rows: 0fr → 1fr` animation, so it expands to the content's
  natural height with no JS measurement and no arbitrary max-height.
- Chevron rotates 180° when open; header is a real `<button>` with `aria-expanded`/`aria-controls`.

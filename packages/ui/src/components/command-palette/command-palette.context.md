---
name: CommandPalette
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.3.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: query, type: string, default: undefined }
  - { name: onQueryChange, type: "(q: string) => void", default: undefined }
  - { name: placeholder, type: string, default: "Search…" }
  - { name: children, type: ReactNode, default: undefined }
  - { name: className, type: string, default: undefined }
states: [closed, open, "empty query", "with results"]
depends_on: []
tokens:
  - --color-overlay
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --shadow-modal
---

## What it is

The ⌘K search overlay: a top-anchored panel with a search input (leading glyph + an Esc chip) and a
results region. Built from the owner shell SearchModal (`owner-shell.tsx:231`). The Modal shell was
already a MATCH; this is the palette body the library lacked (RFC #6 #20). Portalled to `document.body`.

## When to use / not use

- **Use** for a global ⌘K search / command launcher (owner console).
- **Do not** put search logic or result navigation here — the palette owns the shell, input, scrim, Esc,
  and focus; the consumer renders results into `children` and owns what selecting a result does.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | `boolean` | — | Controlled visibility (the app wires ⌘K to toggle it). |
| `onClose` | `() => void` | — | Esc / scrim / Esc-chip. |
| `query` / `onQueryChange` | `string` / `(q)=>void` | — | Controlled search text. |
| `placeholder` | `string` | `Search…` | Input placeholder. |
| `children` | `ReactNode` | — | Results / grouped results / empty state. |

## Behavior

- Portalled, top-anchored (pt-80), scrim closes; Escape closes; the input autofocuses on open.
- `role="dialog" aria-modal`; results area scrolls (`max-h-[50vh]`).
- Presentational shell — no search, no keyboard result navigation beyond focus (if a screen needs
  arrow-through-results, that's a flagged follow-up; the old SearchModal had none).

---
name: Menu
kind: component
status: stable
audience: [owner, kitchen, waiter, admin]
figma: "Menu item" (3 variants · 4084:32649, 4084:32641, 4084:32645) — figma-sync
since: 0.2.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: items, type: "MenuItem[]", default: undefined }
  - { name: align, type: "'start' | 'end'", default: "start" }
  - { name: positioning, type: "'anchored' | 'fixed'", default: "anchored" }
  - { name: label, type: string, default: undefined }
  - { name: children, type: ReactNode, default: undefined }
  - { name: className, type: string, default: undefined }
states: [closed, open, "item hover/focus", "selected item", "destructive item"]
depends_on: []
tokens:
  - --color-border-subtle
  - --color-panel-bg
  - --color-page-bg
  - --color-brand-primary
  - --color-brand-primary-muted
  - --color-text-primary
  - --color-text-danger
  - --color-negative-bg
---

## What it is

A minimal anchored popover list for menu triggers (`DropdownButton` and the like). `role="menu"` with
`menuitem` / `menuitemradio` children, keyboard navigation (↑/↓ wraps, Home/End), Escape to close,
click-outside to close, and focus-return to the trigger on close. The caller owns the `open` state and
provides the trigger via `children`; `Menu` renders the panel anchored beside it.

## When to use / not use

- **Use** for a multi-item dropdown: a date-range picker, a business/location switcher, a row's
  overflow actions. Built from the real menus in `frontend/` — the date-range dropdown
  (`owner-dashboard-screen.tsx:45`) and the business switcher (`owner-shell.tsx:422`), both `role="menu"`
  multi-item lists with click-outside.
- **Do not use** for a single toggle (just a `Button`), a form `<select>` (use `Select`), or a blocking
  choice (use `ConfirmDialog`). This is deliberately small — not a headless-menu framework (RFC #4 §2.4,
  option (a)).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | `boolean` | — | Controlled by the trigger. |
| `onClose` | `() => void` | — | Fired by Escape, click-outside, or after an item is chosen. |
| `items` | `MenuItem[]` | — | `{ label, onSelect, icon?, selected?, destructive?, disabled? }`. `selected` present → `menuitemradio` with a trailing check. |
| `align` | `'start' \| 'end'` | `start` | Which edge the panel aligns to. |
| `positioning` | `'anchored' \| 'fixed'` | `anchored` | `anchored` = `position: absolute` in the relative root (default, flows with the trigger). `fixed` = portalled to `document.body`, fixed-positioned to the trigger rect, opens below when the list fits, else above, else on the roomier side **capped to that space with the list scrolling inside**; **follows the trigger** on scroll/resize and closes only when the trigger leaves the viewport. Use inside scrolling `DataTable` rows and the `DateRangePicker` popover so the panel escapes overflow clipping. |
| `label` | `string` | — | Accessible name (`aria-label` on the menu). |
| `header` | `ReactNode` | — | Non-interactive content above the items (e.g. an account avatar + name/email, a business identity line), separated by a hairline. Not a menu item — no `role`, not in the arrow-key cycle. |
| `footer` | `ReactNode` | — | Content below the items, separated by a hairline — e.g. a "Log out" row. A focusable `[role^="menuitem"]` inside it joins the arrow-key cycle; plain content is just rendered. |
| `children` | `ReactNode` | — | The trigger element. |

## Behavior

- **Keyboard:** on open, focus lands on the selected item (or the first). ↑/↓ move and wrap; Home/End
  jump to the ends; Escape closes and returns focus to the trigger.
- **Pointer:** a mousedown outside the root (trigger + panel) closes it.
- **Selection:** choosing an item calls `onSelect` then `onClose`.
- **Header / footer slots:** an optional `header` renders above the items and `footer` below, each with a
  hairline separator. The header is for identity/context (avatar + name, business line) and is
  non-interactive; the footer is for a trailing action (e.g. "Log out"). This lets headered dropdowns —
  the owner account menu and restaurant switcher — use the shared `Menu` instead of a hand-rolled
  dropdown, without expanding `MenuItem` (richer rows stay out of the flat item list).
- **Positioning (`anchored`, default):** the panel is `position: absolute` inside a `relative` root — no
  portal. Use when the trigger is not inside an overflow-clipping/scrolling container.
- **Positioning (`fixed`) — RFC #6 §2.3 upgrade:** the panel is portalled to `document.body` and
  fixed-positioned against the trigger's bounding rect, so it escapes overflow clipping (table row `⋮`,
  header dropdowns inside scroll areas). It **flips above** the trigger when there is not enough room
  below, clamps horizontally into the viewport, and never runs off-screen: when the list is taller than
  the room on either side it is capped (`max-height`) and scrolls inside. On page scroll / resize it
  **re-anchors to the trigger** and closes only once the trigger leaves the viewport (2026-12-31: closing
  on every scroll made it flash open-and-shut during trackpad momentum and on phone address-bar resizes;
  a 17-item row menu flipped above and lost its first items past the top edge). The upgrade
  is **additive**: `anchored` is unchanged, so every existing call site (`DropdownButton`) compiles and
  behaves exactly as before. New consumers (`DataTable`, `DateRangePicker`) opt in with `positioning="fixed"`.

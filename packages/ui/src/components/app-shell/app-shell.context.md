---
name: AppShell
kind: component
status: stable
audience: [owner, kitchen, waiter, admin]
figma: "Top bar" (10 variants · 170:6680, 168:6844, 168:6719 …) — figma-sync
since: 0.3.0
props:
  - { name: nav, type: "{ kind: 'sidebar' | 'tabs' | 'bottom-bar' }", default: undefined }
  - { name: primaryNav, type: ReactNode, default: undefined }
  - { name: header, type: ReactNode, default: undefined }
  - { name: headerExtra, type: ReactNode, default: undefined }
  - { name: content, type: ReactNode, default: undefined }
  - { name: footer, type: ReactNode, default: undefined }
  - { name: sidebarOpen, type: boolean, default: undefined }
  - { name: onSidebarOpenChange, type: "(open: boolean) => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [sidebar, tabs, bottom-bar, "sidebar drawer open (phone <md)", "sidebar icon rail (tablet md)", "sidebar full (desktop lg)", "bottom-bar rail (wide)"]
depends_on: [Responsive]
tokens:
  - --color-page-bg
  - --color-panel-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --color-overlay
  - --shadow-modal
---

## What it is

The one composable shell primitive for the Servd consoles (RFC #6 §2.1). It lays out `header` /
`primaryNav` / `content` (+ optional `footer`) per a `nav` shape and **owns every nav responsive
switch**, so an app supplies slot content and picks `nav.kind` — it never hand-rolls a shell or a nav
breakpoint. Parallels `DataTable` owning the `row ↔ card` switch.

Three real shapes, one per console (cited from the extraction):

- **`sidebar`** — **owner + admin** (`owner-shell.md`): left nav + top bar, with **three responsive
  states** AppShell owns: **phone (<md)** a **drawer** behind a scrim; **tablet (md, 768–1023)** a **64px
  icon-only rail**; **desktop (lg, ≥1024)** the **full 240px sidebar**. `sidebarOpen` /
  `onSidebarOpenChange` control the phone drawer (or omit for uncontrolled). At the tablet rail AppShell
  renders `primaryNav` collapsed — the app's nav reads `useAppShellNav().collapsed` to render icons only
  (labels, sub-navs and badges hidden); nav supplied outside a shell defaults to not-collapsed.
  The top bar has no bottom border at rest (Figma); once the content scrolls, a hairline `border-border`
  appears so content sliding under the bar reads as scrolled rather than as a stray strip.
- **`tabs`** — **kitchen** (`kitchen-app.md`): a top tab-switch in the header, no sidebar (tablet/kiosk).
  `headerExtra` carries the glanceable header stats.
- **`bottom-bar`** — **waiter** (`waiter-app.md`): a **bottom tab bar on phone, a left rail on tablet+**
  (AppShell owns this switch). Phone-first; the content column reserves the bottom-bar height + the phone
  safe-area inset.

## When to use / not use

- **Use** as the outermost layout of every console app's routed area. The app renders its nav list,
  brand/search/account, and page into the slots.
- **Do not** put app- or data-specific logic here (search modal, account dropdown, SSE badges) — those
  are slot *content* the app owns. AppShell is `type:ui` and imports only `@servd/core` + sibling
  primitives; it never touches `@servd/api` or an app.
- **Do not** add a fourth bespoke shape by hand-rolling around it — if a real new shape appears, extend
  the `nav` union here (and flag it).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `nav` | `{ kind: 'sidebar' \| 'tabs' \| 'bottom-bar' }` | — | Discriminated union; drives the layout + which responsive switch applies. |
| `primaryNav` | `ReactNode` | — | The app's nav content; AppShell positions it (sidebar/drawer, in-header tabs, or bottom-bar/rail). |
| `header` | `ReactNode` | — | Top-bar leading content (brand/search). |
| `headerExtra` | `ReactNode` | — | Top-bar trailing content (kitchen stats, owner actions). |
| `content` | `ReactNode` | — | The page. |
| `footer` | `ReactNode` | — | Optional, below the content column. |
| `sidebarOpen` | `boolean` | — | `sidebar` only: controlled drawer state on narrow viewports. Omit for uncontrolled. |
| `onSidebarOpenChange` | `(open) => void` | — | Drawer open/close callback. |

## Behavior

- **Responsive switches live here** via `useBreakpoint()` (the `Responsive` helper): `sidebar` is a
  scrimmed drawer at `base`, a 64px icon rail at `md`, and the full sidebar at `lg`; `bottom-bar` renders
  a fixed bottom bar below `md` and a left rail at `md`+. A consumer never writes these breakpoints.
- At the `sidebar` **tablet rail**, AppShell wraps `primaryNav` in a context that an app's nav reads with
  `useAppShellNav()` → `{ collapsed }`, rendering items icon-only (e.g. `<NavItem collapsed>`). The phone
  drawer and the desktop sidebar are unchanged (`collapsed: false`); only the rail collapses.
- `sidebar` drawer is uncontrolled by default (internal open state) and auto-closes when the viewport
  grows past mobile; pass `sidebarOpen`/`onSidebarOpenChange` to control it.
- The `nav` switch is exhaustively handled (a `never` guard forces a new kind to be implemented).
- Chrome is token-only; the hamburger is an inline glyph (no icon dependency for one piece of chrome).

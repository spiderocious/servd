---
name: Responsive
kind: layout
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.3.0
props:
  - { name: mobile, type: ReactNode, default: undefined }
  - { name: desktop, type: ReactNode, default: undefined }
states: [mobile, desktop]
depends_on: []
tokens: []
---

## What it is

The breakpoint helper for **structural** responsive switches — the ones a CSS `md:` class cannot
express because two genuinely different component trees (or a JS branch) are involved. Ships three
exports:

- **`useBreakpoint()`** → `'base' | 'md' | 'lg'` (Tailwind defaults: `md` = 768px, `lg` = 1024px),
  updated on resize. For JS logic: AppShell choosing `sidebar ↔ drawer`, DataTable choosing
  `rows ↔ cards`.
- **`useIsMobile()`** → `boolean` (true below `md`). Sugar for the frequent binary branch.
- **`<Responsive mobile={…} desktop={…} />`** → renders one tree by breakpoint. The screen-level
  mechanism for `DesktopX` / `MobileX` pairs — the extraction's strongest responsive finding
  (customer-menu Desktop*/Mobile* pairs, owner tables rows↔cards).

## When to use / not use

- **Use** `useBreakpoint` / `useIsMobile` inside a component that must branch in JS (AppShell, DataTable
  own their nav/row switches with it, so consumers never hand-roll a media query).
- **Use** `<Responsive>` when a screen has two distinct components for phone vs desktop and you want the
  switch in one place.
- **Do not use** it for a layout that only *reflows* — prefer Tailwind responsive classes
  (`Grid cols={{ base: 1, md: 2 }}`, `hidden md:block`). Those are cheaper (no JS, no reflow) and stable
  across SSR/hydration. `<Responsive>` mounts only one branch, so it's a real switch, not a CSS hide.

## Props (`<Responsive>`)

| Prop | Type | Default | Notes |
|---|---|---|---|
| `mobile` | `ReactNode` | — | Rendered below `md` (768px). |
| `desktop` | `ReactNode` | — | Rendered at `md` and up. Also the SSR/server default. |

## Behavior

- **SSR-safe:** on the server (no `window`) it reports `lg` / renders `desktop`, then corrects on mount
  via a resize read in `useEffect` — so the richer layout is the server default and hydration converges.
- Threshold is `md` = 768px, matching the `md:` utilities the rest of `@servd/ui` uses, so JS and CSS
  breakpoints never disagree.
- This is the internal mechanism for AppShell's nav switches and DataTable's row↔card switch (§2.1/§2.2).

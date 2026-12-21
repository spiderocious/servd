---
name: StorefrontHeader
kind: component
status: stable
audience: [guest]
figma: 2036:3477
since: 0.9.0
props:
  - { name: name, type: string, default: undefined }
  - { name: logoUrl, type: "string | null", default: undefined }
  - { name: location, type: string, default: undefined }
  - { name: hours, type: string, default: undefined }
  - { name: tableLabel, type: string, default: undefined }
  - { name: search, type: string, default: undefined }
  - { name: onSearchChange, type: "(value: string) => void", default: undefined }
  - { name: cartCount, type: number, default: undefined }
  - { name: cartLabel, type: string, default: undefined }
  - { name: onCart, type: "() => void", default: undefined }
  - { name: onCallWaiter, type: "() => void", default: undefined }
  - { name: callLabel, type: string, default: undefined }
  - { name: onThemeToggle, type: "() => void", default: undefined }
  - { name: themeOpen, type: boolean, default: "false" }
  - { name: themePanel, type: ReactNode, default: undefined }
  - { name: className, type: string, default: undefined }
states: [desktop, phone, phone search open, cart with count, call in progress]
depends_on: []
tokens: [--color-panel-bg, --color-page-bg, --color-border-subtle, --color-nav-item-active, --color-brand-primary, --color-text-primary, --color-text-muted, --color-w-badge, --font-display]
---

## What it is
The guest storefront top bar. Desktop: logo + name + location/hours on the left; search, theme toggle,
"Call waiter", table chip and cart pill on the right. Phone: logo; theme, search (opens a full-width
field) and cart-with-badge icons. Switches layout by CSS breakpoint (`md`).

## Props
Brand block: `name`, `logoUrl` (initials fallback), `location`, `hours` (each line hidden when empty).
`tableLabel` chip. Controlled `search`/`onSearchChange`. `cartCount` (+ `cartLabel` override, e.g. "Order in
progress") and `onCart`. `onCallWaiter` (+ `callLabel` while a call is active). `onThemeToggle`, `themeOpen`,
and `themePanel` — the desktop appearance popover rendered under the theme button.

## States
desktop · phone · phone-search-open · cart-with-count · call-in-progress.

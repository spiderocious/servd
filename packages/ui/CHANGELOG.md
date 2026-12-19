# @servd/ui — Changelog

All notable changes to the Servd design-system package. This project follows semver; while pre-1.0,
minor versions may carry breaking changes.

## 0.3.3 — 2026-12-19

**New component: `Thumbnail`.** A small rounded-square image tile with a muted placeholder fallback,
for list rows that show a little picture of a thing (a dish, a category). Ported from the hand-rolled
`Thumb` in `owner-menu-group-screen.tsx:149`. Square + content, where `Avatar` is circular + identity —
the two stay separate on purpose. Needed as a library component (not an app-local widget) because the
`no-tailwind-in-screens` rule bans Tailwind in app `features/**` *including* widgets, so the
`object-cover` photo tile can't live in the app. Surfaced on the owner menu-group port.

## 0.3.2 — 2026-12-19

**New primitive: `Text`.** The typography primitive — `size` (xs…2xl + `display`), `weight`, `tone`
(reuses the shared `ColorToken` text tokens), `align`, `truncate`, polymorphic `as`. The design system
shipped layout primitives + components but **no typography primitive**, which made zero-Tailwind text
impossible in screens. `Text` is the single source for text so the `no-tailwind-in-screens` rule holds
for text, not just layout. Surfaced on the first owner screen port.

## 0.3.1 — 2026-12-19

**`Menu` — additive `header` / `footer` slots.** `Menu` gained optional `header` and `footer`
`ReactNode` slots, rendered above/below the items with a hairline separator. The header is
non-interactive identity/context (an account avatar + name/email, a business identity line); the
footer is a trailing action (e.g. "Log out"). This lets headered dropdowns — the owner **account
menu** and **restaurant switcher** — use the shared `Menu` instead of a hand-rolled dropdown, without
bloating `MenuItem` (richer content stays out of the flat item list). Fully additive: callers that
pass neither are unchanged. Surfaced while porting the owner shell (screen-port phase).

## 0.3.0 — 2026-12-18

RFC #6 — **Gap-Build: complete `@servd/ui` from the extraction gaps ledger.** Built every `GAP-shared`
component the RFC #3 screen extraction found missing, so the screen port is thin assembly, not
hand-rolling. No `GAP-app-local` widgets were built (those are the port's job).

**Three LOCKED architectural contracts:**

- **`AppShell`** — one composable slot primitive (not three shells). `nav` discriminated union
  `{ kind: 'sidebar' | 'tabs' | 'bottom-bar' }` with an exhaustive guard; slots `header` / `primaryNav` /
  `content` (+ `footer`). **Owns every nav responsive switch** (sidebar↔drawer, bottom-bar↔rail) via the
  new `Responsive` helper, so apps never hand-roll a nav breakpoint. Covers the owner/kitchen/waiter shapes.
- **`DataTable`** — generic data grid (columns config, selection, row `⋮`→`Menu`, pagination slot).
  **Owns the `rows↔cards` responsive switch** (`<table>` at md+, label/value cards below). `ComparePlansTable`
  left separate.
- **`Menu` upgrade (in place, additive)** — new `positioning?: 'anchored' | 'fixed'`; `anchored` is the
  unchanged 0.2.0 behavior, `fixed` portals to `document.body`, flips above when no room below, and closes
  on scroll/resize. Existing call sites untouched.

**New components:** `Responsive` (+`useBreakpoint`/`useIsMobile`), `AppShell`, `DataTable`, `Pagination`,
`Chart` (bar + line/area + donut, dependency-free SVG), `Avatar`, `Board`/`BoardColumn`, `DateRangePicker`
(preset ranges), `Tabs`, `SegmentedControl`, `Radio`/`RadioGroup`, `FileUpload` (+`capture` camera mode),
`Accordion`/`AccordionItem`, `Stepper`, `ProgressBar`, `DeltaChip`, `ColorSwatch`, `Divider`,
`CommandPalette`.

**Additive changes to existing components:** `Menu` (`positioning`), `StatCard` (`deltaSlot` to accept a
`DeltaChip`), `WaiterTabBar` (safe-area inset — this **is** the BottomNav gap, waiter-only, not generalized).

**Decisions:** `Badge`'s six variants already cover the status set (no new tones). `CategoryPill.Row`
"More ▾" overflow deferred (scroll works; build opt-in only if a screen proves the need). Icon gaps closed
by convention — `Download`→`FileDownloadLine`, `ExternalLink`→`ShareBoxLine` (no bare glyph in RemixIcon;
`@servd/icons` generator left intact). Illustration assets: shared brand marks via the `@servd/ui/*`
subpath export, flow-specific art stays app-local.

**Gate:** `nx run-many -t typecheck,lint,build` green across all 10 projects; `servd ui check` 71 valid;
every new symbol confirmed in `dist/index.d.ts`.

## 0.2.0 — 2026-12-18

RFC #4 — **component depth + imperative overlay service.** Narrowly lifted the 0.1.0 "faithful port, no
invented API" rule: added depth ONLY where a real `frontend/` call site proved the need (each addition
cited in its `context.md`). No breaking changes to 0.1.0 components.

### Added — Part A (component depth)

- **`buttonClasses` helper** (`primitives/button/button-classes.ts`): the single source of truth for
  Button-family visuals. `Button` and the new `LinkButton` both compute from it, so they can't drift.
- **`Button` — `weight?: 'semibold' | 'medium'`**: `medium` absorbs the old `PillButton` (45 uses) and
  `RoleButton` (9 uses). The shared Button was already a pill (`rounded-pill`), so weight was the real gap.
- **`Button` — `iconOnly`** (discriminated union): square icon-only button with **type-required
  `aria-label`** (`tsc` errors without it). Absorbs `CloseButton` (3 uses) + overlay close buttons.
- **`LinkButton`**: looks like `Button` but renders `<a>` (real middle-click / cmd-click / open-in-new-tab
  / copy-link). `disabled` → no href + `aria-disabled` + `pointer-events-none`. Closes 74 navigate-onClick
  buttons + 10 styled `<Link>`s.
- **`Menu`** (`components/menu/`): minimal anchored popover list — `role="menu"`, `menuitem`/`menuitemradio`,
  ↑/↓ (wrap) + Home/End, Escape, click-outside, focus-return. Built from the real date-range + business
  switcher menus (RFC #4 §2.4 option a; not a headless-menu framework; portal flagged as follow-up).
- **`DropdownButton`** (`primitives/button/`): `Button` (trailing caret) + `Menu`, pure composition.

Audited and deliberately **not** expanded: `Banner` dismissible (the only case is a separate `PromoBanner`
marketing widget → Agent-2), `Badge` tones (already 6), `Input/Select/Textarea` (already have error/affixes).

### Added — Part B (overlay launcher)

- **`overlay/` area:** `Overlay` singleton + `OverlayHost`.
  - `overlay-service.ts` — the **pure** store (`import type { ReactNode }` only; zero React-runtime /
    component imports). `Overlay.confirm(opts): Promise<boolean>`, `Overlay.open(render, opts?)`,
    `Overlay.sheet(render, opts?)`, `Overlay.dismissAll()`.
  - `overlay-host.tsx` — the ONLY component-coupled file; maps queued entries → real `ConfirmDialog` /
    `Modal` / `Drawer`. No portal (those surfaces already use `fixed inset-0 z-50`). Mount once per app
    at the root (documented in `overlay.context.md`; NOT mounted in `apps/*` — that's the screen port).
  - Dismissal resolves the negative answer (never rejects); `dismissAll()` settles all pending to `false`;
    resolve-before-remove; Escape closes the topmost overlay only. All verified in the `:5180` preview.
- Flagged follow-ups (no proven call site): `Overlay.prompt()`, and hawk's `typedConfirm`/`delayedSend`.

### Foundation edit (ledger)

- `icons/index.ts`: renamed `RiMenuLine as Menu` → `as MenuIcon` (nothing imported it) to avoid clashing
  with the new `Menu` component.

### Gate

`servd ui check` → 52 valid. `nx run-many -t typecheck,lint,build` → **10 projects green** (incl ui-preview,
182 modules). Barrel exports every new symbol + its types.

## 0.1.0 — 2026-12-18

First frozen release of `@servd/ui` — the RFC #2 component library. **Handoff version for the
screen-port agent (RFC #3).** Every component is a faithful rewrite of its `frontend/src/ui/`
counterpart (same look + behavior, not a redesign), written in Tailwind v4 shorthand against the
`@theme` token map, depending on `@servd/core` only.

### Added — 48 components

**Reference primitive (1):** Button.

**Form primitives (5):** Input, Select, Switch, Textarea, Checkbox.

**Layout primitives (7):** Box, Flex, Stack, Row, Grid, Spacer, Center — token-only structure that
everything else composes on.

**Domain components (35):**

- _Feedback / status:_ Spinner, Skeleton, Badge, Banner.
- _Lists & nav:_ FormField, ListRow, NavItem, FilterButton, CategoryPill (compound: `.Row`).
- _Toggles / options:_ AppearanceOption, LoginMethodToggle, BillingCycleToggle.
- _Cards:_ StatCard, BestSellerCard, ItemCardGrid, ItemCardPopular, PlanCard, CallCard, OrderCard,
  KitchenTicket.
- _Widgets:_ ResendTimer, CallWaiterButton, AuthTopBar, WaiterTabBar, WaiterStatusStep.
- _Overlays:_ Modal, Drawer, ConfirmDialog, WelcomeSheet, ItemDetailSheet, WaiterCallModal.
- _Tables:_ ComparePlansTable.
- _Inputs / bars:_ OtpInput, CartBar.
- _Toast:_ Toast (view) + ToastProvider + useToast (queue + hook, lifted from the old
  `@shared/context/toast-context` into the shared layer so every app shares one implementation).

### Foundation edits (sanctioned, additive)

- `tokens/theme.css`: added `--color-*` shorthand mappings consumed by these components, the
  `scrollbar-none` utility, and the `confirm-dialog-in` / `tooltip-in` / `toast-in` keyframes
  (verbatim from the old `index.css`). `tokens/tokens.css` (design truth) was **not** touched.
- `icons/index.ts`: extended the `@icons` → `@remixicon/react` proxy with the aliases these
  components need (e.g. `Monitor`).

### Conventions honored

- Folder-per-component: `index.ts` + `<name>.tsx` + `<name>.context.md` + `<name>.story.tsx`.
- Props derived from real `frontend/` call sites; divergences flagged, not silently expanded. Where a
  screen used a richer local variant (StatCard/CallCard/AppearanceOption/OrderCard), the shared
  component stays simple and the richer variant is deferred to the screen port (per the user's
  cards-milestone decision: separate components, not a shared expand).
- Token-arbitraries converted to shorthand; raw px geometry with no shorthand equivalent preserved
  exactly; bespoke hardcoded hexes with no token equivalent kept exact and documented (CartBar
  `#1c1c1e`, OrderCard status badges, WaiterCallModal chip hover `#d8d6d2`). Hardcoded hexes that
  *are* tokens were converted to shorthand (fixing latent dark-mode bugs).
- Latent keyboard-a11y gap fixed in the rebuild for Modal / Drawer (Escape-to-close, scroll lock,
  focus save/restore); a full focus-trap is a documented follow-up for the screen port.

### Gate at freeze

`pnpm servd ui check` → 48 valid. `nx run-many -t typecheck,lint,build -p ui` → green.
`nx build ui-preview` → green (all stories render; both themes verified). The public barrel
(`src/index.ts`) re-exports all 48, confirmed resolvable from the built `dist/index.d.ts`.

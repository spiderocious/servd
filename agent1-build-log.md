# Agent 1 — `@servd/ui` build log

Running, per-component record (RFC #2 §8). Newest at the bottom of each layer.

Conventions: each component = folder with `index.ts` + `<name>.tsx` + `<name>.context.md` +
`<name>.story.tsx`, exported from `packages/ui/src/index.ts`. Greened after each with
`pnpm servd ui check` + `nx run-many -t typecheck,lint,build`.

---

## Foundation-file edits ledger

These files are owned by RFC #1 (foundation). web/CLAUDE.md sanctions adding token→shorthand mappings
to `theme.css` and aliases to `@icons`; every such edit is logged here for a clean audit trail.
(`tokens.css` is design truth — never edited. No `nx.json`/`eslint.config.mjs`/`rules.md` edits.)

| File | Edit | Needed by |
|---|---|---|
| `src/tokens/theme.css` | `@theme` token→shorthand mappings (the color/radius/space/shadow/font vocabulary, ~a dozen keys) | Layers A–C (all components use shorthands) — verified by peer: no dup keys, `@source`/imports intact |
| `src/tokens/theme.css` | **`@utility scrollbar-none`** added after the `@theme` block (cross-browser hidden-scrollbar) | `CategoryPill.Row` — old frontend referenced a `scrollbar-none` class that had NO CSS behind it (dead class); defined here as the real utility. Confirmed generated in preview CSS (`scrollbar-width:none` + `::-webkit-scrollbar`). **Flagged to foundation as a shared utility.** |
| `src/icons/index.ts` | `@icons` aliases (proxy over `@remixicon/react`) | Spinner (`Loader2`), Checkbox/Select/Input (`Check`/`ChevronDown`/`Search`…), Banner (status icons), FilterButton (`SlidersHorizontal`), ListRow (`ChevronRight`), NavItem (`Home`/`Receipt`/`Bell`/`Settings`) — all pre-existing in the proxy |
| `src/icons/index.ts` | **`RiComputerLine as Monitor`** added to the Appearance group | `AppearanceOption` story (System option); companion to existing `Sun`/`Moon` |
| `src/tokens/theme.css` | **`@keyframes confirm-dialog-in` / `tooltip-in` / `toast-in`** after the utilities block (verbatim from old frontend index.css) | `ConfirmDialog` (`animate-[confirm-dialog-in_…]`); toast/tooltip to come. Flagged to foundation as shared keyframes. |

---

## Layer A — layout primitives (`packages/ui/src/primitives/layout/`) — ✅ DONE, frozen-candidate

Location note: initially scaffolded under `components/`; moved to `primitives/layout/` per
foundation-rfc.md:142 (`primitives/layout/`) + the approved plan, flagged by the principal UI
engineer. Move was clean (siblings moved together; only `_preview` story import depth + the barrel
changed). All subsequent layers reference `primitives/layout/`.

Shared internal module: `primitives/layout/_layout/scales.ts` — token→class lookups as **literal
class strings** (no dynamic `p-${k}`, so Tailwind's scanner sees them). `satisfies Record<…>`.
Not public (no context/story). Spacing keys `1|2|3|4|5|6|8|10|12|16` map 1:1 onto Tailwind's
default scale (= `--space-*`, 4pt grid), so no `@theme` spacing map is needed.

| Component | Source of contract | Props derived | Notes |
|---|---|---|---|
| `Box` | RFC §3.1 + rules §3 | `as, p/px/py/pt/pr/pb/pl, m/mx/my/mt/mr/mb/ml, radius, bg, border, color, w, h, maxW` | The escape hatch; token-only unions for color/radius; `className` forwarded (screens still lint-blocked from raw utilities). |
| `Flex` | RFC §3.1 | `as, direction, gap, align, justify, wrap, inline` | base for Stack/Row |
| `Stack` | RFC §3.1 | `as, gap, align` | vertical Flex shorthand (`depends_on: [Flex]`) |
| `Row` | RFC §3.1 | `as, gap, align(=center), justify` | horizontal Flex shorthand; `align` defaults `center` (the common case) |
| `Grid` | RFC §3.1 + Q1 | `as, cols, gap, flow` | `cols` = count `1-6,12` OR responsive `{base,md,lg}`; responsive classes are literals → verified `md:/lg:grid-cols-*` generate in preview CSS |
| `Spacer` | RFC §3.1 | `size, grow` | fixed spacing-grid box OR `flex-1` filler; `aria-hidden` |
| `Center` | RFC §3.1 | `as, inline` | grid place-items-center; no tokens |

**Greened:** `servd ui check` → 8 valid (Button + 7). `nx run-many -t typecheck,lint,build` → 9
projects green. ui-preview builds (49 modules); generated CSS contains the responsive grid,
radii, spacing, `place-items-center`, `flex-1` — so `@source` reaches `@servd/ui` correctly.

**Flags to foundation:** see the Foundation-file edits ledger (top) for theme.css/@icons additions.
New shared utility flagged: `@utility scrollbar-none` in theme.css. (G1 CLI fixed by foundation; G3
cosmetic CSS warning from Button's context.md example string persists, owned by foundation.)

---

## Layer B — form primitives (`packages/ui/src/primitives/`) — ✅ DONE

Ported from `frontend/src/ui/primitives/*.tsx`. Old impls used the verbose token-arbitrary form
(`bg-[var(--color-panel-bg)]`, `text-[var(--color-text-primary)]`); rewritten to v4 shorthand
against the theme (`bg-panel`, `text-text`, `border-border`, `border-negative`, `rounded-input`).
**Geometry rule (confirmed with principal UI engr):** token arbitraries → shorthand always; raw
px geometry with no shorthand equivalent (switch track `w-[36px] h-[20px]`, knob `size-[14px]`
`translate-x-[16px]`, checkbox `rounded-[4px]`) → kept exact to match frontend/ (no-visual-change
is paramount). Spacing/radii/colors that map to a token → shorthand.

Call-site reality (grepped `frontend/src`): form primitives are barely used in screens yet —
`Input`/`Select`/`Textarea` only in `design-system-screen.tsx`; `Switch` in owner taxes-tab +
kitchen size-toggle-drawer (both bare + `aria-label`, inside clickable rows); `Checkbox` only in
the DS screen. So the **old primitive is the primary contract** (RFC §6: thin usage → cover the
variants the old component already supports, optional-with-default). All real props captured.

| Component | Old → new props | Behavior preserved |
|---|---|---|
| `Input` | `error, leftElement, rightElement` + native | error red border/ring + aria wiring; left/right affix padding |
| `Select` | `error, placeholder` + native | custom ChevronDown, `appearance-none`, disabled placeholder option |
| `Switch` | `checked, onCheckedChange, id, label, disabled, aria-label` | `role=switch`, **click `stopPropagation`** (clickable rows), sliding knob, label layout |
| `Textarea` | `error` + native | vertical resize, 80px min, error state |
| `Checkbox` | `label, error` + native (omit `type`) | `sr-only` input drives box via `peer-*`; `group-has-checked` check reveal; clickable label |

**Greened:** `servd ui check` → 13 valid. `nx run-many -t typecheck,lint,build` → 9 projects.
Generated preview CSS confirms `border-negative`, `peer-checked:bg-brand`,
`group-has-checked:opacity-100`, `peer-focus-visible`, `appearance-none`, `min-h-20`, `sr-only`.
**Visual verify in ui-preview (browser):** Input (default/left-icon/error-red/disabled/types),
Switch (off/on/label/disabled + toggled live — onCheckedChange works), Checkbox
(unchecked/checked-brand-fill/error-red/disabled) all render identical to the old frontend.

## Layer C — domain components (`packages/ui/src/components/`) — IN PROGRESS (19 of 34)
<!-- 19 done: spinner skeleton badge banner · form-field list-row nav-item · filter-button category-pill
appearance-option login-method-toggle billing-cycle-toggle · stat-card best-seller-card item-card-grid
item-card-popular plan-card call-card · order-card kitchen-ticket. 15 remaining.
Count note: RFC §3.3 estimated "35" domain components; the real folder count is 34 — CategoryPill +
.Row is ONE compound component (not two), and toast is one multi-file component. Library total at
freeze = 14 (button + 6 form + 7 layout) + 34 = 48, matching the RFC's 48 headline. Current: 33 built
(= servd ui check 33 valid), 15 Layer C to go. -->


Icon convention: all components import icons via the **`@icons`** alias (web/rules.md §4 + Button
gold standard), not relative paths. The 5 earlier files that used relative `../../icons` were
swapped and re-greened; `@icons` is defined in packages/ui/tsconfig.json + tsconfig.base.json and
resolves in the ui package build.

Usage guidance (from principal UI engr): leaf components (spinner/skeleton/badge/banner) are simple
— move quick. The cards/overlays/parts (order-card, kitchen-ticket, stat-card, list-row, nav-item,
drawers/modals) are used HEAVILY + variably — grep every call site in frontend/src/features, take
the union of real variants, fold screen-side hand-rolled Tailwind into props. Compound families:
only namespace if real usage shows a header/row/cell or body/footer family; else keep single.
Record the decision in each context doc.

### Done (leaf, 4)
| Component | Props | Notes |
|---|---|---|
| `Spinner` | `size` (sm/md/lg) | `role=status` + sr-only; `text-brand`; Loader2 via @icons |
| `Skeleton` | `height, width, rounded` (sm/md/full) | `animate-pulse bg-border`; size via inline style (runtime), conditional-spread for exactOptionalPropertyTypes |
| `Badge` | `variant` (default/positive/warning/negative/info/brand), `size` (sm/md) | status colors → shorthand (`bg-positive-bg text-positive border-positive-border`); px type sizes kept exact |
| `Banner` | `type` (info/positive/warning/negative), `message, linkLabel, onLinkClick` | `role=alert`; 4 icons via @icons; `rounded-lg`→`rounded-input` (both 8px) |

**Greened:** servd ui check → 17 valid; nx typecheck,lint,build -p ui green.

### Done (field/row/nav, 3) — first heavy-usage batch, grepped
| Component | Props | Real-usage finding folded in |
|---|---|---|
| `FormField` | `label, htmlFor, error, hint, required, children` | 1:1 port; error uses `text-negative` (= old `--color-negative-fg`); `text-xs`=12px matches old `text-[12px]`; `gap-1.5` kept exact |
| `ListRow` | `leading, title, subtitle, value, meta, status, onClick` | **`status: ReactNode` ADDED** — report screens needed a trailing status pill and had hand-rolled a *local* ListRow in `owner/screen/parts/report-ui.tsx` (see owner-reports-waiter-calls-screen.tsx:262). Folding it in lets Agent 2 delete the local dup. |
| `NavItem` | `icon, label, badge, state, collapsed, hasSubnav, as, href` | **`hasSubnav: boolean` ADDED** — folds the `className={'hasSubnav' in item ? 'pr-[36px]' : undefined}` the owner shell hand-rolled (owner-shell.tsx). `rounded-[10px]` geometry kept exact (no token). |

**Greened:** servd ui check → 20 valid; nx typecheck,lint,build -p ui green.

### Done (toggles/pills/buttons, 5) — mostly thin usage, one compound, one flag
| Component | Props | Notes / real-usage finding |
|---|---|---|
| `FilterButton` | `state (default/open/applied), count` | thin usage (DS screen only — old component is contract); `h-[38px]`/`min-w-[20px]` kept exact |
| `CategoryPill` + `.Row` | `label, active` / `categories, active, onSelect` | **compound** `Object.assign(Root,{Row})` per approved plan; `scrollbar-none` was a DEAD class in old frontend (no CSS) → defined the real `@utility` in theme.css |
| `AppearanceOption` | `icon, label, description, selected, onClick` | shared radio-row ported 1:1. **FLAG:** guest menu-overlays hand-rolls a separate `variant: sheet/popover` version (diff radius/padding, masked-URL icons, radio image) — real design variant, NOT folded unilaterally; needs product/design call |
| `LoginMethodToggle` | `value (email/phone), onChange` | thin usage; active pill `shadow-[0_1px_3px_…]` + `h-[44px]`/`p-[4px]`/`gap-[4px]` kept exact |
| `BillingCycleToggle` | `value (monthly/quarterly/annually), onChange` | thin usage; option set + "2 months free" badge = product contract (not invented); `text-[11px]` badge kept exact |

**Greened:** servd ui check → 25 valid; nx typecheck,lint,build -p ui green; ui-preview builds, new
utilities (`scrollbar-none`, `bg-brand-muted`, `bg-positive-bg`) confirmed in generated CSS.

**Open decision to surface at milestone:** AppearanceOption sheet/popover variant (above).

### Done (cards, 6) — grepped call sites; two reconciliation flags found
| Component | Props | Notes / real-usage finding |
|---|---|---|
| `StatCard` | `label, value, delta, deltaDirection, selected, meta` | ported shared card 1:1 (exact Figma geom: `px-[24px] pt-[20px] pb-[22px]`, `text-[30px]/leading-[38px]`, negative tracking). **FLAG:** owner reports screens use a *different* local stat card (`report-ui.tsx`: DeltaChip pill + help icon + "vs prev. period" + `sub`, smaller `p-[16px]`/`text-[22px]`) — separate design, not a prop union. Real usage of THIS card = `label`/`value` subset. |
| `BestSellerCard` | `rank, itemName, category, gross, orderCount` | thin usage (DS only); 1:1 port |
| `ItemCardGrid` | `name, price, originalPrice, variationCount, imageUrl, onClick` | thin; exact inline SVG placeholder + `aspect-square` kept; browser-verified (placeholder, strike-through, variations chip) |
| `ItemCardPopular` | `name, price, prepTime, imageUrl, onClick` | thin; `aspect-[4/3]` + `font-display` uppercase title; inline SVG placeholder kept |
| `PlanCard` | `name, price, period, tagline, tag, features, ctaLabel, highlighted, selected, onSelect` | 1 real site (`plan-select-screen.tsx`) — call site uses exact old props, no hand-roll to fold; `rounded-[14px]`/`rounded-[6px]` geom kept |
| `CallCard` | `tableNumber, reason, location, note, timer, onAccept, onPass, accepting` | ported shared card 1:1 (exact geom: `p-[16px]`, 52×52 tile, `rounded-[16px]`). Note bubble `bg-[#efefed]` (hardcoded hex = kbd-bg) → **`bg-kbd-bg` shorthand** — fixes a latent DARK-MODE bug (old hex stayed white in dark; shorthand themes to `#2a2926`), pixel-identical in light. Browser-verified in BOTH themes. **FLAG:** live waiter screen uses a far richer local CallCard (3 statuses waiting/mine/done, tone-driven tile, whole-card open overlay, "Call for help"/"Mark as done" actions) — design expansion, not a prop union. |

**Browser verification (:5180, both themes):** StatCard (30px value, ↑green/↓red deltas, selected
border), CallCard (amber tile, kbd-bg note bubble themes correctly light+dark, dimmed accepting),
ItemCardGrid (SVG placeholder, strike-through, variations chip), AppearanceOption (brand radio).
Preview gotcha hit: an orphaned Vite kept :5180 after `pkill` of the nx wrapper and served a STALE
glob (new components missing from nav) — fix is to kill by `lsof -ti:5180`, not just the nx process.

**Greened:** servd ui check → 31 valid; nx typecheck,lint,build -p ui green.

**Three flags for the cards/overlays milestone check-in:** (1) AppearanceOption sheet/popover variant
(icon ReactNode vs masked-URL is the crux); (2) StatCard reports-screen DeltaChip variant; (3) CallCard
rich 3-state waiter variant. All are design expansions, not mechanical folds — surfaced to user, not
resolved unilaterally. None blocks the library freeze (they're Agent-2 screen-port concerns).

**→ Decision history (two user answers; the SECOND, informed one stands).**
1. First I asked (AskUserQuestion, this session): the user chose **"Expand all 3"**. I built all three
   as single richer components (variant/mode props) and browser-verified them.
2. The peer's separate relay thread then came back: the user had clicked "expand" WITHOUT the
   one-vs-two picture; once the peer explained expand = one component w/ variants vs separate = two
   components, the user chose **"separate components."** Since that reversed a decision the user gave ME
   directly, I confirmed it in MY channel (AskUserQuestion) rather than act on a relay — the user
   confirmed **"Separate — split them back."** Both channels now agree; no contradiction.

**→ FINAL (split back to shared contract only), each re-greened + browser-verified:**
- `StatCard` → `kpi` only (big value + trend icon + meta + selected). Reports DeltaChip variant = Agent 2.
- `CallCard` → waiting/accept-pass only. **Kept** the `bg-kbd-bg` dark-mode fix. Waiter 3-state = Agent 2.
- `AppearanceOption` → settings radio row only. **Kept** `icon?: ReactNode` + the themeable token dot
  (both genuine improvements). Guest sheet/popover = Agent 2.
Attribution comments reworded to: "shared contract; richer <reports/waiter/guest> variant deferred to
the screen port per the user's cards-milestone decision (separate components, not a shared expand)."

Process note: a peer-relayed reversal of a direct-to-me user decision was confirmed at the source in my
own channel before reworking (mirror of how the peer confirmed my channel's answer earlier). Built
splittable, so the revert was mechanical.

### Done (two big cards, 2) — compound candidates → both SINGLE
| Component | Props | Decision / notes |
|---|---|---|
| `OrderCard` | `tableNumber, orderId, placedTime, meta, total, paymentStatus, status (5), items[], kitchenNote, timerLabel, size, on{Primary,Secondary}Action(+Label)` | **SINGLE** (owner-orders + DS both use it whole; no sub-family). Hexes→shorthands (tile `badge-bg`, qty `kbd-bg`, Paid `paid-*`, note `page`); status-badge palette kept exact (bespoke, no token — the one non-theming spot, documented). **FLAG:** richer owner-orders local OrderCard (OrderView + cash/void + "Paused·N over") deferred to screen port, same split rule. Browser-verified all 5 states. |
| `KitchenTicket` | `tableNumber, orderId, location, serverName, timerLabel, late, items[], allergyNote, status (new/preparing/ready), onToggleItem, onAction(+Label,Disabled), footerSlot` | **SINGLE** + it's the REAL contract (live kitchen screens use it directly, not a DS demo). 1:1 port, token-arbitraries→shorthands. Tone `icon: ReactNode` (Banner pattern) not a component type — fixed a TS2322, no @icons barrel touch. Browser-verified new/preparing/ready/late. |

**Greened:** servd ui check → 33 valid; nx typecheck,lint,build -p ui 9/9 green (nx is the gate, not the
CLI — CLI only reads context.md frontmatter, missed the TS2322).

### Done (widgets 5 + overlays 3)
- Widgets: `ResendTimer`, `CallWaiterButton`, `AuthTopBar` (logo→`logo?:ReactNode` slot, text wordmark
  default, so @servd/ui stays asset-free), `WaiterTabBar`, `WaiterStatusStep`. All thin except
  AuthTopBar (5 real auth screens). `shadow-1`→`shadow-card`, `action-destructive`→`destructive`.
- Overlays: `Modal`, `Drawer` (right/bottom), `ConfirmDialog` (uses shared `Button`). role="dialog"
  vs "alertdialog". Added `@keyframes confirm-dialog-in/tooltip-in/toast-in` to theme.css (ledgered).
  **A11y fix (surfaced, option A per peer's a11y observation, user-class "latent bug fixed in rebuild"
  like CallCard dark-mode):** old Modal/Drawer had `aria-modal="true"` but NO Escape + NO focus
  handling. Added Escape-to-close + focus-into-panel-on-open + focus-restore-on-close to both (matching
  ConfirmDialog's existing Escape pattern). Documented in both context docs' Behavior sections. A full
  focus-TRAP (tab containment) intentionally NOT added — higher-risk, noted as future enhancement.

**Greened:** servd ui check → 41 valid; nx typecheck,lint,build -p ui green.

### Done (inputs/bars 2 + sheets 3 + table 1 + toast)
- Inputs/bars: `OtpInput`, `CartBar` (bespoke `#1c1c1e` pill kept + documented).
- Sheets (all panel-content only, host in `Drawer`): `WelcomeSheet`, `ItemDetailSheet`
  (`children` slot for category pills; meemaw `<Show>`→conditional), `WaiterCallModal` (inline
  `EtaRing` SVG — px geometry preserved; chip `#e4e4e1`→`bg-nav-item-active` [is that token], hover
  `#d8d6d2` kept exact [no token]; bespoke shadow preserved). All DS-only usage → old = contract.
- Table: `ComparePlansTable` → **SINGLE** (private `Cell` not exported; meemaw `<Repeat>`→`rows.map`).
  `item-detail-sheet` also **SINGLE** (one export, `children` slot not a sub-family).
- `Toast` = **view + provider + hook in one folder** (NOT the speculated 4-file split): `toast.tsx`
  (view; imported image icons → `@icons` glyphs, no bundled assets) + `toast-provider.tsx`
  (`ToastProvider` + `useToast` co-located — hook needs the private context; old frontend also kept
  them together) + `index.ts`. Figma node id `ServdToast 2144:1417` (only non-TBD figma in the set).

**🔴 Barrel gap caught at pre-handoff (peer) + fixed:** toast folder was built + valid + previewable
but NOT re-exported from `src/index.ts` — `servd ui check` (frontmatter) said 48-valid and nx was
green (no consumer yet), so neither gate caught it. Added the Toast section to the barrel; verified
`dist/index.d.ts` re-exports `Toast/ToastProvider/useToast` + types, and a throwaway `import … from
@servd/ui`-dist typechecks clean. (Lesson: barrel re-export is a THIRD gate the two automated ones miss.)

**Greened:** servd ui check → 48 valid; nx typecheck,lint,build -p ui green; nx build ui-preview green
(all stories, both themes browser-verified: WaiterCallModal ring/steps + Toast dark pill faithful).

---

## FREEZE — 0.1.0 (2026-12-18)

**48 components built, all green. Library frozen for RFC #3 (screen port).**
- `package.json` version = `0.1.0` (already set by foundation; confirmed).
- `CHANGELOG.md` written (full 0.1.0 inventory + conventions + gate results). No git tag (`web/` not a repo).
- Final inventory: 1 Button + 5 form + 7 layout + 35 domain = **48**; barrel = 48 value exports.
- **Next:** peer does final confirm → formally hands RFC #4 (component depth + imperative overlay
  service, at `ai-engineering/sprints/007-…/frontend/depth-and-overlay-service-rfc.md`) → then RFC #3.
  Do NOT start #4 until the formal handoff; the 48 are the freeze line.

---

## RFC #4 — Part A: Component depth (2026-12-18)

Formal handoff received from the principal after the 0.1.0 freeze. Narrowly lifted the "faithful port,
no invented API" constraint: added depth ONLY where a real `frontend/` call site proves it (§2.1 test),
each addition cited in its context.md.

**Button family — shared helper (anti-drift, §2.5):** extracted `buttonClasses(variant,size,weight,fullWidth,iconOnly)`
into `primitives/button/button-classes.ts`. `Button` AND `LinkButton` both compute from it → cannot drift.

1. **`weight?: 'semibold' | 'medium'` on Button** — absorbs `PillButton` (45 uses, def
   `features/owner/screen/settings/shared.tsx:195`) AND `RoleButton` (9 uses, def `roles-shared.tsx:148`).
   KEY FINDING: the shared Button is ALREADY a pill (`rounded-pill`=999px, `h-[38px]`), so the shape was
   never the gap — the only real difference PillButton/RoleButton exposed was `font-medium` vs
   `font-semibold`. So weight, not a `shape` axis. (Didn't add shape on taste — §2.1.)
2. **`iconOnly` on Button (discriminated union)** — `ButtonProps = LabelledButtonProps | IconOnlyButtonProps`;
   when `iconOnly:true`, **`aria-label` is TYPE-REQUIRED** (verified: `tsc` errors on `<Button iconOnly>`
   without aria-label — TS2322 "aria-label missing but required in IconOnlyButtonProps"). Absorbs
   `CloseButton` (3 uses, def `menu-overlays.tsx:94`) + overlay close buttons. Square geometry via the helper.
3. **`LinkButton`** (`link-button.tsx`) — renders `<a>`, shares `buttonClasses`. `disabled`→ no href +
   `aria-disabled` + `pointer-events-none`. Framework-agnostic (plain `<a href>`, NOT a router Link —
   that binding is Agent-2's). Closes 74 `navigate()`-onClick buttons + 10 `<Link to=ROUTES>`.
4. **`Menu`** (`components/menu/`) + **`DropdownButton`** (`primitives/button/`). **Menu scope call: §2.4
   option (a)** — a real minimal Menu primitive (role="menu", menuitem/menuitemradio, ↑/↓ wrap + Home/End,
   Escape, click-outside, focus-return-to-trigger), NOT an ad-hoc toggle-list. Chosen on evidence: the 2
   genuine dropdowns (date-range `owner-dashboard-screen.tsx:45`, business switcher `owner-shell.tsx:422`)
   are multi-item, keyboard-navigable, `role="menu"` lists. `DropdownButton` = Button(trailing caret) +
   Menu, pure composition. NOT a headless-menu framework (§2.4 caution).

**Audited, deliberately NOT expanded (§2.1 — no taste-padding):**
- `Banner` dismissible? NO. The only "dismissible banner" is `PromoBanner` (owner-dashboard-screen:146) —
  a bespoke gradient marketing widget w/ CTA + photo cluster, a DIFFERENT component, not the status Banner.
  Stays an Agent-2/screen concern (§2.1 "different design, not a missing prop"). Flagged, not built.
- `Badge` — already has 6 tones (default/positive/warning/negative/info/brand). No gap.
- `Input/Select/Textarea` — already have error/prefix/suffix/leftIcon. No gap.

**Foundation-file edit (ledger):** `icons/index.ts` — renamed `RiMenuLine as Menu` → `as MenuIcon` to
avoid a name clash with the new `Menu` COMPONENT (nothing imported the icon yet; safe). No new aliases
needed (story uses existing `Clock`/`Trash2`/`ChevronDown`).

**Gate (FULL run-many, all projects — the real gate; `-p ui` alone misses story/@icons bundle errors):**
`servd ui check` → 51 valid. `nx run-many -t typecheck,lint,build` → **10 projects green** (incl ui-preview,
178 modules). Barrel exports Button(+weight/iconOnly types), LinkButton, DropdownButton, buttonClasses,
Menu + all prop types. (`icons:*` package is mid-scaffold by another agent — not mine.)

Part A done. Next: Part B — imperative Overlay launcher service.

---

## RFC #4 — Part B: Imperative Overlay launcher (2026-12-18)

Studied the hawk-ui reference (`/Users/feranmi/codebases/2026/ohlify/backend/packages/hawk-ui/src/modals/`,
read-only, NOT imported) — carried over the architecture, adapted to @servd/ui, kept the API minimal.

**`packages/ui/src/overlay/` (new top-level area, alongside primitives/ & components/):**
- `overlay-service.ts` — the PURE store + `Overlay` singleton. Verified by eye + grep: the ONLY import is
  `import type { ReactNode } from 'react'` (type-only, erased; zero React-runtime, zero component). This is
  the seam. API: `confirm(opts)→Promise<boolean>`, `open(render,opts?)→OverlayHandle`, `sheet(render,opts?)`,
  `dismissAll()`. `settle()` resolves-BEFORE-remove (no unmount/remount flash). Dismissal resolves negative,
  NEVER rejects. `dismissAll()` settles all pending → false.
- `overlay-host.tsx` — the ONE component-coupled file; `<OverlayHost/>` subscribes + maps entry.kind →
  real ConfirmDialog/Modal/Drawer. **ConfirmOptions.destructive → ConfirmDialog's `danger` prop** (its prop
  is `danger`, not `destructive` — mapped in the host). surface:'drawer'→Drawer(bottom default), else Modal.
- **Stacking/Escape fix:** each of Modal/Drawer/ConfirmDialog attaches its OWN `window` keydown→Escape
  listener, so a naive stack would close ALL on one Escape. The host settles close/cancel for the TOPMOST
  entry only (`topId = entries.at(-1)?.id`; non-top close calls are ignored) → one Escape closes one overlay.
  Did NOT modify the three components (keeps them independently usable). Browser-verified: raised a confirm
  over a base Modal, one Escape closed only the confirm (`stacked confirm → false`), base stayed open.
- `overlay.context.md` (kind: service) documents the API + the mount point ("once at app root, inside theme
  provider, after router outlet; no portal needed") + flagged follow-ups. `overlay.story.tsx` interactive demo.

**Mount point: NOT wired into apps/\* (that's Agent-2/screen-port).** Documented only.

**Browser-verified on :5180 (both themes):** `confirm`→true on explicit confirm, →false on Escape/scrim;
self-dismissing `open` sheet; stacked Escape order. All per §3.5 done-criteria.

**Flagged follow-ups (no proven call site — §3.3):** `Overlay.prompt()` (no single-value modal found),
hawk's `typedConfirm`/`delayedSend`/`feedback` (no Servd need).

**Gate (FULL run-many):** `servd ui check` → 52 valid; `nx run-many -t typecheck,lint,build` → 10 projects
green (ui-preview 182 modules). `overlay-service.ts` purity re-confirmed. Barrel exports Overlay+OverlayHost+types.

---

## RFC #4 — FREEZE 0.2.0 (2026-12-18)

Both parts built + documented + previewed + 10-project green. `package.json` → 0.2.0; CHANGELOG 0.2.0 entry
written. Peer independently re-verified (full --skip-nx-cache run) and formally handed off RFC #3 (screen
extraction) + confirmed @servd/icons is done (2,936 icons, type:core). Next: RFC #3.

---

## RFC #6 — Gap-Build → FREEZE 0.3.0 (2026-12-18)

Built every `GAP-shared` component from `extraction/gaps-ledger.md`. Baseline verified green first
(10 projects, recorded). Built in dependency order: Menu upgrade → Responsive helper → AppShell +
DataTable → Pagination → mid-size (Chart, Board, DateRangePicker, Tabs, FileUpload, Accordion, Avatar) →
small (SegmentedControl, Radio, Stepper, ProgressBar, DeltaChip, ColorSwatch, Divider) → CommandPalette.

**3 LOCKED contracts (built to spec, peer-verified at hard-core checkpoint):**
- AppShell — slot primitive, `nav` discriminated union (sidebar/tabs/bottom-bar) + exhaustive `never`
  guard; owns sidebar↔drawer + bottom-bar↔rail via `Responsive`. Zero @servd/api/app imports.
- DataTable — generic grid, owns rows↔cards; row ⋮ → fixed Menu; pagination slot. ComparePlansTable
  left separate.
- Menu — additive `positioning: 'anchored'(default)|'fixed'(portal+flip+close-on-scroll)`; no fork.

**Component delta:** +18 new (Responsive, AppShell, DataTable, Pagination, Chart, Avatar, Board,
DateRangePicker, Tabs, SegmentedControl, Radio/RadioGroup, FileUpload, Accordion, Stepper, ProgressBar,
DeltaChip, ColorSwatch, Divider, CommandPalette) + 3 additive upgrades (Menu positioning, StatCard
deltaSlot, WaiterTabBar safe-area). Barrel 100→138 export lines; components 36→52, primitives 7→9.

**Overlaps resolved with the principal (flagged, not self-decided):**
- BottomNav (#6) = existing WaiterTabBar + a safe-area inset tweak; NOT a new generic component (waiter
  is the sole consumer; promote only if a 2nd app grows a bottom bar). Documented in its context.md.
- KitchenTicket left frozen/untouched (base; rich board card is port work).

**Decisions recorded:**
- Icon gaps (§4): no bare Download/ExternalLink glyph in RemixIcon → standardized on `FileDownloadLine`
  and `ShareBoxLine`. `@servd/icons` generator left intact (generated files not hand-edited).
- Illustration assets (§3.3): shared brand marks via the `@servd/ui/*` subpath (exports map already has
  `"./*": "./src/*"`); flow-specific art (ai-snap steps) stays app-local. No SVGs ported this phase
  (that's screen-port work) — convention documented for the port.
- Badge (§3.1): 6 variants already cover the status set — no new tones (verified, documented).
- CategoryPill.Row "More ▾" overflow (§3.1): deferred — scroll works; opt-in `overflowMenu` only if a
  screen proves the need (evidence-driven).
- `react-hooks/exhaustive-deps` is NOT in web/eslint.config.mjs → no `eslint-disable` for it; deps fixed
  honestly (AppShell `setOpen` memoized with useCallback).

**Tailwind note:** Chart is the first component to use `fill-*`/`stroke-*` utilities — confirmed Tailwind
v4 generates them from the `@theme` color map (verified `.fill-brand`/`.fill-chart-bar`/`.stroke-brand`
in the compiled preview CSS).

**Gate (FULL run-many):** `nx run-many -t typecheck,lint,build` → 10 projects green; `servd ui check` →
71 valid (warnings are the cosmetic `figma: TBD` placeholders, sprint-006 reconciles). Every new symbol
confirmed in `dist/index.d.ts` (toast-barrel check). `package.json` → 0.3.0; CHANGELOG 0.3.0 entry written.
No `.tsx` under `web/apps/*/src/features`. `frontend/` and `@servd/api` untouched.

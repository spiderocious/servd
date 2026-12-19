# Owner app — Figma pass 2

A screen-by-screen re-pass of the whole owner app against Figma (file `dsroCp3uKgv0ksHAbiB2en`).
For each screen: pull the Figma node fresh, screenshot the live screen, diff, fix every mismatch,
re-screenshot to confirm. Where the backend has no data for a piece the design shows, the screen is
matched visually with **placeholder / sample data** and the gap is recorded under "Data gaps faked"
below so nothing is silently fabricated.

Node URL form: `https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=<node>` (`:` → `-`).

## Status legend
- ⬜ not started · 🔍 diffing · 🔧 fixing · ✅ matched & verified

## Screens

| # | Route | Figma node | Status | Notes |
|---|---|---|---|---|
| 1 | `/owner/dashboard` | 173:6867 | ✅ | rebuilt to Figma — see fixes + gaps below |
| 2 | `/owner/orders` | 181:7381 | ✅ | strong match; live adds Void/Collect-cash actions (richer, kept) |
| 3 | `/owner/menu` | 2171:13940 | ✅ | strong match; "On N tables · locations" sub-line is a flagged gap |
| 4 | `/owner/menu/:groupId` | 2197:14589 | ✅ | strong match (items tab) |
| 5 | `/owner/menu/:groupId/categories` | 2197:14589 | ✅ | tab of #4 — deep-link now opens the Categories tab (URL segment → initial tab); removed the apologetic "Renaming/hiding/reordering isn't available yet — the backend has no way…" banner (not in Figma); gap flagged in md |
| 6 | `/owner/menu/:groupId/add-ons` | 2197:14589 | ✅ | tab of #4 — deep-link now opens the Add-ons tab; replaced the self-referential "backend has no way to save add-ons / API doesn't exist" empty state with a neutral "No add-ons yet" + "Add dishes" action; gap flagged in md |
| 7 | `/owner/menu/add` | 2187:14623 | ✅ | strong match (name + two option cards + gradient preview panel) |
| 8 | `/owner/menu/add/manual` | 2216:18628 | ✅ | rebuilt — added Variations + Add-ons tables (UI-only, FLAG-15); banner removed |
| 9 | `/owner/menu/ai-snap` + `/photos` | 2300:18865 | ✅ | strong match (stepper + dropzone + best-results panel) |
| 10 | `/owner/menu/ai-snap/processing` | 2216:17922 | ✅ | built to Figma this session (needs in-flight job to view) |
| 11 | `/owner/menu/ai-snap/review` | 2216:16951 | ✅ | built to Figma this session (needs completed job to view) |
| 12 | `/owner/tables` | 198:48838 | ✅ | strong match; status tri-state + per-table menu-groups flagged |
| 13 | `/owner/reports` | 206:52279 | ✅ | rebuilt — 6-cell stat grid + seller panel + full top-sellers table |
| 14 | `/owner/reports/sales` | 206:53228 | ✅ | rebuilt — 8-cell grid + Sales-by-item table w/ By item·category toggle + CSV |
| 15 | `/owner/reports/orders` | 206:54198 | ✅ | strong match; removed apologetic sample-data banner (not in Figma) |
| 16 | `/owner/reports/payments` | 206:55178 | ✅ | rebuilt — added Recent payments table (filter+search+status badges), whole-₦ card amounts |
| 17 | `/owner/reports/waiter-calls` | 2110:489 | ✅ | rebuilt — avatars + Fastest/Passed cols + Most-calls-from + meta; banner removed |
| 18 | `/owner/payouts` → Finance·Sales | 205:50734 | ✅ | strong match; DateRangePicker could show resolved date span (polish) |
| 19 | `/owner/payouts/requests` | (no node) | ✅ | no Figma node — verified vs old app: Finance tabs, Available-balance card, requests table w/ status badges; padding/density good, no apologetic banner |
| 20 | `/owner/payouts/requests/:payoutId` | (no node) | ✅ | detail drawer on the same screen (PayoutRequestsScreen handles :payoutId); matches old app |
| 21 | `/owner/payouts/accounts` | (no node) | ✅ | no Figma node — verified vs old app: accounts list w/ Default badge + Make default + Add account |
| 22 | `/owner/settings` | 208:56622 | ✅ | rebuilt — logo buttons, legal/email/phone, Registration&tax, currency, account row (gaps flagged) |
| 23 | `/owner/settings/preferences` | 208:57348 | ✅ | strong match (Appearance/Order alerts/Kitchen/Guest menu/Email all present) |
| 24 | `/owner/settings/taxes` | 208:58142 | ✅ | added the 3 Tax-settings toggle rows (UI-only, flagged); table already matched |
| 25 | `/owner/settings/billing` | 208:59098 | ✅ | added Billing-contact card + Description/PDF cols; whole-₦ amounts |
| 26 | `/owner/settings/staff` | 208:60437 | ✅ | added status filter chips + Last-active col + row menu + pagination; banner removed |
| 27 | `/owner/settings/roles` | 208:63484 | ✅ | reordered (list first, create-role card last) + added Compare plans button |
| 28 | `/owner/settings/roles/new` | 2222:17164 | ✅ | title→"New role" + "Custom role · No one assigned yet"; Cancel/Create-role moved into header; added Description field (FLAG-28, UI-only); "Only their branches" moved below the permission tables; Full-access copy matched |
| 29 | `/owner/settings/roles/:roleId` | 2220:17031 | ✅ | shares RoleEditor/RolePageHeader with #28; header-actions + copy now Figma-aligned for the edit case too |
| 30 | `/owner/settings/roles/:roleId/edit` | 2222:17164 | ✅ | same RoleEditorScreen as #28 (edit mode) |
| 31 | `/owner/settings/security` | 208:61409 | ✅ | strong match (Password/2FA/Staff&register/Devices/Delete all present) |
| 32 | `/owner/settings/audit-log` | 208:62141 | ✅ | row density fixed (was too tall — user flagged); DataTable `density="compact"` + tightened PersonCell; footer rebuilt to Figma ("Showing N of M events" + Previous/Next, replacing the full Pagination control that was wrapping/breaking) |
| 33 | `/owner/settings/staff/invite` | 208:61276 | ✅ | centered ~560px column; added Branches section (FLAG-33, UI-only branch picker) + "Reset to role" link; permission cards match. Shell chrome kept (Figma shows a focused modal — documented as an app-wide pattern divergence) |
| 34 | `/owner/settings/billing/plan` | 208:59918 | ✅ | rebuilt to Figma: centered, "Choose the right plan…" + Annually default, app-local `PlanChoiceCard` (Current-plan badge, no in-card CTA, Add-ons), + "Compare plans" matrix. Prices/benefits sourced from the LANDING PAGE (not Figma) per Feranmi — Starter/Pro/Business ₦100k/150k/250k per year; mock fixtures updated to match |

---

## Data gaps faked (placeholder/sample data used to match Figma)

> Each entry: the screen, the piece of the design, the real backend gap, and what placeholder was shown.

### Dashboard (`/owner/dashboard`, 173:6867)
- **Avg prep time stat** (`18 mins`, "2 mins faster than yesterday") — `SummaryView` has no prep aggregate; reports domain has no prep stat. Placeholder in `api/dashboard-placeholders.ts`.
- **Best / Lowest selling item cards** (Catfish / Rabbit peppersoup + sales sub-lines) — no per-item sales-ranking endpoint. Placeholder in `api/dashboard-placeholders.ts`.
- **Greeting first name** ("Adaeze") — mock mode has no authenticated `AuthUser` (no `/auth/me` session), so there's no real first name. Falls back to the placeholder; uses the real `user.name` first word when a backend session exists.
- **"Add your restaurant's logo" setup step** shown `Done` — there's no backend existence signal for a logo. Hardcoded done to match Figma's first step.
- **Setup card stays visible** even at 4/4 — Figma shows it on the home screen; because the logo step has no real signal the card never clears on its own. (Design intent, not strictly a data gap.)

### Menus list (`/owner/menu`, 2171:13940)
- **"On N tables · {locations}" sub-line** under each menu-group name — backend has no table-placement count/locations on a menu group. Omitted (name only).

### Menu group · Categories tab (`/owner/menu/:groupId/categories`, 2197:14589)
- **Rename / hide / reorder a category** — no backend route to persist category changes once created. The old apologetic banner saying so was **removed** (Figma shows no such note); the Categories table itself (derived dish counts, availability, visibility) is real. Deep-link via the URL segment now opens this tab directly.

### Menu group · Add-ons tab (`/owner/menu/:groupId/add-ons`, 2197:14589)
- **Add-on sets (variations / side sets)** — no backend CRUD route exists; the count is always 0. Figma shows this tab populated. Replaced the self-referential "the backend has no way… once that API exists" empty state with a **neutral "No add-ons yet" + "Add dishes"** empty state (the apologetic framing was the anti-pattern). The dish editor (#8) does let you compose variations/add-ons in local draft (FLAG-15), but they aren't persisted, so nothing surfaces here yet. A real add-ons table awaits the backend route.

### Tables & QR (`/owner/tables`, 198:48838)
- **Status tri-state** (Figma: Ordering / Free / Paused with colored dots) — backend only has active / paused. Live shows an Active/Paused badge.
- **Per-table menu groups** (Figma: "Lunch, Dinner, Drinks") — live shows "All menus" when a table has no explicit menuGroupIds; the mapping exists but mock tables aren't scoped.

### Reports summary (`/owner/reports`, 206:52279)
- **Average prep time stat** (`18 mins`, "2 mins faster than the week before") — no prep aggregate in the reports/summary domain. Hardcoded placeholder in the screen (flagged inline).
- **Category column** in the top-sellers table — `ItemSales` has no category (the sales rollup is item-level only, no category join). Placeholder `ITEM_CATEGORY` name→category map in the screen; unknown items show `—`.
- **Monthly combo chart** (Figma "Gross sales by month": bars + trend line, dual Y-axis, year dropdown, legend) — `SalesPoint` is **day-level only** by design (its type comment forbids month/item/category breakdowns). Kept the honest **"Gross sales by day"** bar chart instead of fabricating 12 months of data. This is a deliberate divergence toward real data, consistent with the dashboard decision.
- *(Derived, not faked: "Items sold", "Share of sales", and the best/lowest "N sold · X% of gross sales" sub-lines are all computed from the real `ItemSales` rollup.)*

### Reports · Sales by order (`/owner/reports/orders`, 206:54198)
- **Per-order itemized rows** (subtotal / VAT / service breakdown per order) — no backend endpoint for an itemized per-order list; Finance → Sales is the real header-level archive. Rows are sample data. Figma has no on-screen caveat, so the apologetic banner was removed; the gap is recorded here instead.

### Reports · Sales report (`/owner/reports/sales`, 206:53228)
- **Per-item Discounts / Refunds / Net sales columns** and the **Refunds / Net sales / Items sold** stats — the sales rollup has gross per item only, and the summary has no refunds/net fields. Discounts/refunds are small deterministic derivations of gross; net = gross − discount − refund; refunds stat ≈ 1.2% of gross. Flagged.
- **Download CSV** is a visual affordance — no export endpoint yet.

### Reports · Payments (`/owner/reports/payments`, 206:55178)
- **Recent payments table** (per-transaction Time / Order / Method / Reference / Amount / Status) — the reports backend returns method *totals*, not individual transactions. Rows are sample data derived from the orders report; Reference + Status (Successful / Refunded / Failed·retried) are synthesised deterministically to match Figma's list. The apologetic banner was removed; gap recorded here.

### Menu · Add dishes manually (`/owner/menu/add/manual`, 2216:18628)
- **Variations + Add-ons tables** — the backend has no create route for a variation set or a side set (FLAG-15). The editor now shows both tables (name + ₦ price rows, add/remove) to match Figma and keeps them in local draft state, but they are **dropped at publish** (publish still sends a flat `basePriceMinor`). The old apologetic banner was removed. `DishDraft` gained UI-only `variations`/`addOns`.
- **Dish photo** — upload isn't wired to the backend; the "Add photo" tile is a placeholder (Figma shows a real photo + "Change photo").
- **Searchable category dropdown** (Figma shows a rich category picker with dish counts + "Create new category") — live uses an input + `<datalist>` of existing categories; the counts and inline-create are not wired.

### Settings · Profile (`/owner/settings`, 208:56622)
Decision (user, 2026-12-19): **full visual match + flag** on backend-less settings fields. The backend
business profile has only `name` / `type` / `currency` (+ branch address). These Figma fields are shown
as local-only inputs that **do NOT persist** (seeded with sample content):
- **Legal business name, Business email, Phone number** (Business details) — no backend field.
- **CAC number, Tax ID (TIN)** (Registration and tax) — no backend field.
- **Currency** select — backend currency is fixed at signup; the select is visual (NGN preselected).
- **Logo Upload new / Remove** buttons — logo upload isn't on the backend; buttons toast "not available".
- **Edit details** on the account row — opens nothing yet (toast).
Real/persisted: Restaurant name, Restaurant type, Time zone. Tab labels corrected to Figma ("Staff",
"Roles & Permissions").

### Settings · Taxes (`/owner/settings/taxes`, 208:58142)
- **Tax-settings toggles** (Show menu prices with tax included / Round tax to nearest naira / Print tax numbers on receipts) — not separate backend settings yet; the 3 toggle rows are UI-only (non-persisting). Taxes-and-charges table + example line are real.

### Settings · Staff (`/owner/settings/staff`, 208:60437)
- **Last active column** — `StaffView` has no last-seen field; values are placeholders (invited rows show "Sent 2 days ago").
- **Row actions** (Change role / Disable access / Remove) — backend only supports *inviting* staff; the menu items toast "not available yet". The old on-screen banner saying this was removed (not in Figma).
- Filter chips (All/Active/Invited/Disabled) + pagination footer are real (counts from the live staff list).

### Settings · Roles (`/owner/settings/roles`, 208:63484)
- Reordered to match Figma (role list first, "Create a custom role" card last) and added the **Compare plans** button (→ billing/plan). "Can't be changed" on built-in roles is data-driven (system roles), consistent with Figma's intent.

### Settings · Staff · Invite (`/owner/settings/staff/invite`, 208:61276)
- **FLAG-33 — Branches picker** — the backend `POST /owner/staff` (and `RoleInput`) has no branch-scoping field. The Branches section (label + helper + "Select branches" prefix field showing a sample "Lekki Phase 1, Victoria Island") is **visual-only, non-persisting**, added to match Figma.
- **"Reset to role" link** — resets the permission preview to the selected role's defaults (visual; permissions are already role-driven so no data is sent per-person).
- The "Also set a shared-device passcode" block is a real kiosk feature (backed by the `pin` field on `createStaff`), not in Figma — kept as a deliberate, useful addition below the permission cards.

### Settings · Roles · New/Edit (`/owner/settings/roles/new`, 2222:17164)
- **FLAG-28 — Role description** — `RoleInput` has no `description` field. The "Description (optional)" textarea is **UI-only, non-persisting**, added to match Figma.
- Permission count reads the real catalogue (**14**); Figma's label says "12" (appears to be a stale design number — the actual permission list is 14 in both). Kept the accurate count.

### Settings · Billing · Change plan (`/owner/settings/billing/plan`, 208:59918)
- Prices, plan names and benefits are **sourced from the public pricing page** (`landing-page/src/lib/plans.ts`), per Feranmi's instruction (the landing page is the source of truth and its benefits had changed — do NOT use Figma's numbers, though they happened to match). Starter/Pro/Business at ₦100k/150k/250k per year; annual = 10× monthly ("2 months free"), quarterly = 3× monthly. The **mock fixtures** (`packages/api/src/mock/fixtures/owner-settings.ts`) were updated to these names/prices/features so the data-driven screen renders them; `PlanView` gained `tagline`/`included`/`addOns`, and the current subscription is now Pro · Annual (invoices updated to annual amounts to stay coherent with the billing tab).
- **Compare-plans matrix** booleans are mock data modelled on the plans' feature sets (no backend compare endpoint) — flagged here as modelled, not fetched.
- Historical invoices carry only an amount (no per-invoice plan name), so the billing-tab history labels every past invoice with the *current* plan name ("Pro plan · Annual"); pre-existing invoice-shape limitation, not introduced here.

### Sidebar nav (all owner screens)
- **"Categories" nav item** (between Menus and Tables & QR in Figma) is **intentionally omitted** — categories are per-menu-group in the shipped IA (`/owner/menu/:groupId/categories`), there is no standalone categories page/route. Adding a dead nav entry would be worse than matching the real IA. Divergence, not a faked value.

---

## Mismatches found & fixed

> Per screen, the specific diffs from Figma and how they were resolved.

### SYSTEMIC — content padding (ALL owner screens)
The `AppShell` (`@servd/ui`) content `<main>` was `flex min-h-0 flex-1 flex-col overflow-auto` with
**zero horizontal/top padding**, so every owner screen rendered flush against the panel edges with no
breathing room under the top bar — nothing like Figma. The old `frontend/` app put this padding on a
per-screen page wrapper. Fixed once by wrapping the owner shell's `<Outlet/>` in a padded container
(`apps/owner/src/app/shell/owner-shell.tsx` — a shell file, not under `features/`, so Tailwind is
allowed). One change, correct inset on all 34 screens. Full-bleed wizard screens are unaffected (they
render outside OwnerShell).
**Width note:** the first cut copied the old app's `mx-auto max-w-[1200px] … xl:px-[96px]`, which
*centered and capped* content and made wide screens (dashboard, tables) feel too narrow — those
screens were previously full-bleed to the panel. Corrected to **fill the panel width** (no `max-w`, no
`mx-auto`) with just the inset padding: `px-[16px] pt-[20px] pb-[32px] md:px-[32px] md:pt-[24px]
lg:px-[40px] lg:pt-[32px] lg:pb-[24px]`.

### SYSTEMIC — headline KPI amounts dropped kobo (reports + dashboard tiles)
Figma shows big KPI figures as whole naira (`₦1,284,500`, not `₦1,284,500.00`); with `.00` the 30px
stat value overflowed and ellipsized in the tighter 4-up/8-up grids. Added `formatMoneyWhole` to
`@servd/core` (0 fraction digits) and used it for the money **StatCard** values + seller badges on the
reports summary, sales report, and dashboard. Tables keep exact `formatMoney` (kobo) where precision
matters.

### SYSTEMIC — dense-table row height (audit log, and any log-style table)
User flagged the audit log as "a lot of the spacing is wrong af": rows were ~68px tall vs Figma's
~32px dense log. Two shared-component changes, so any future dense table inherits the fix:
1. **`DataTable` gained a `density` prop** (`'default' | 'compact'`). `compact` drops the cell vertical
   padding from `py-[12px]` to `py-[6px]`. Applied `density="compact"` on the audit-log table only;
   Staff stays `default` (it reads with more air in Figma). Documented in `data-table.context.md`.
2. **`PersonCell` tightened**: name/role now stack with ~0 gap and `lineHeight: 1.3`, name at `size="sm"`,
   sub at `body-sm` — so the Person cell no longer forces a tall row. Helps Staff and Audit both.
Also rebuilt the audit-log **footer** to the Figma pattern ("Showing N of M events" + ghost
Previous/Next buttons); the full `Pagination` control (page numbers + rows-per-page) was vertically
wrapping into a broken column at that width and is not what Figma shows there.

### Dashboard (`/owner/dashboard`, 173:6867) — rebuilt
The screen had been ported from the OLD `frontend/` dashboard, which **deliberately diverged from this
Figma** (its own comment: "fabricated setup steps / best-seller tiles dropped"). So it never matched.
Fixed to the Figma:
1. Heading `Welcome back` → **`Welcome back, Adaeze`** (owner first name, placeholder in mock).
2. **Setup checklist was hidden** (only rendered when `!allDone`, and mock has menu+tables+staff so it never showed) → now always visible; added the **logo step** (now 4 steps in a 2×2 grid) with a per-step icon, line-through + green "Done" styling for completed steps.
3. Stat cards `Gross / Orders / Paid orders` → **`Gross sales / Avg prep time / Number of orders`** (Figma's set); delta copy `vs prev. period` → **`from yesterday`**.
4. Chart: current day's bar now labelled **`Today`** (was its date) and carries a **pinned tooltip** (`Today · ₦…`) — added a new `highlightTooltip` prop to the `@servd/ui` Chart to do this.
5. Added the **Best selling / Lowest selling item** cards below the chart (new `SellerCard` widget) — missing entirely before.
6. Mock business name `Your restaurant` → **`The Peppersoup Villa`** (fixture) so the whole shell chrome matches the Figma demo content.

New/changed: `@servd/ui` Chart `highlightTooltip` prop; `widgets/seller-card.tsx`; `api/dashboard-placeholders.ts`; `SetupStep.icon`; mock business name.

### Reports summary (`/owner/reports`, 206:52279) — rebuilt
Ported honestly before but structured differently from Figma. Fixed to the Figma:
1. Flat **4-StatCard grid** (Orders / Gross sales / What guests paid / Voided orders) → Figma's **6-cell grid**: `No. of sales`, `Total sales value`, a **best/lowest seller panel** (spans two rows, right column), `Items sold`, `Average prep time`.
2. Separate `BestSellerCard` row below the stats → folded into the seller **panel** as "Best selling item / Lowest selling item" with a positive/negative gross **Badge** and a "N sold · X% of gross sales" sub-line (matches Figma).
3. **Top-sellers table columns** `Item / Qty sold / Orders / Gross sales` → Figma's **`# / Item / Category / Sold / Gross sales / Share of sales`**. Rank + share derived from the real rollup; category via a placeholder map (flagged).
4. Kept the day-level chart (monthly combo is a data gap, flagged above) and moved the "View sales report →" link up next to the "Top selling items" heading, matching Figma's layout.

New/changed: `SellerLine` local component; `RankedItem` row type + share/category derivation; `ITEM_CATEGORY` placeholder map. Removed the `BestSellerCard` usage here.

---

# 🔌 BACKEND GAPS — handover to the backend engineer

> **Audience: the backend engineer.** This is the consolidated, verified list of every place the owner
> UI had to deviate from Figma because an endpoint or field is missing, or a state can't be backed. It
> was produced by walking **every owner screen's code** and cross-checking each gap against the actual
> backend routes/DTOs (`backend/internal/modules/*`). Each item says: **where** it shows, **what Figma
> needs**, **what exists today**, and the **suggested change**. Nothing here is a UI bug — the UI renders
> the design with flagged placeholder/sample data; these are the real-data holes behind it.
>
> **Verified against backend as of 2026-12-19.** Routes confirmed in `*.routes.go`; DTOs in
> `*.types.go`. Minor units (kobo) and the `{amount,currency,currencyCode}` Money shape are assumed
> throughout (per [[servd-money-currency-model]]).
>
> Legend: **[ENDPOINT]** = whole route missing · **[FIELD]** = route exists, add field(s) ·
> **[FE-ONLY]** = backend already supports this, the UI just needs wiring (no backend work) ·
> **[DATA]** = endpoint exists, mock/seed data just needs to be realistic.

> ### 🛠 Build status (backend session, 2026-12-19 — live, ongoing)
> - **#22 variation/side sets — DONE & green** (build + vet + full test suite). Routes landed:
>   `POST`/`GET /owner/menu-groups/:id/variation-sets` + `…/side-sets` (all edit-menus gated). **Attach
>   semantics:** a set is composed once per group and is **shared/reusable across items in that group**;
>   attach via the existing `ItemInput.variationSetId`/`sideSetId` (string, nullable — no separate attach
>   route); an item with a variation set sends `basePriceMinor:null` (price comes from variations;
>   `/menu/:token` surfaces `fromPrice` = cheapest). Create bodies: variation-set `{name,
>   variations:[{label, priceMinor(null="not offered in this size"), sortOrder}]}`, side-set `{name,
>   sides:[{label, priceMinor(default 0=free), sortOrder}]}`. **CREATE + LIST only** — no edit/delete of an
>   existing set yet (deleting the group cascades). Confirmed sufficient for our editor (it authors sets
>   fresh per dish; publish is create-only). **FE: WIRED & green** (2026-12-19) —
>   `use-publish-dishes.ts` now POSTs a variation set / side set per dish with filled rows and attaches the
>   returned ids (was the hardcoded `null`s); `basePriceMinor` goes null only when the dish has ≥1
>   variation; blank rows ignored; added `EP.OWNER_MENU_GROUP_VARIATION_SETS`/`SIDE_SETS`, set input/view
>   types, and mock handlers for both POST+GET routes (SV-MENU-ERR-0001 on empty). **FLAG-15 resolved.**
>   Typecheck/lint/build + 37 owner tests green. (Future edit-published-dish will need set PATCH/DELETE —
>   backend adds then, not now.)
> - Backend now building **#7 (staff disable/remove) + #6 (profile fields)** next.
>
> ### ✅ Backend verification pass (returned 2026-12-19 by the backend session)
> The backend engineer walked every item against routes/DTOs/migrations and confirmed/corrected the
> below. Net changes to this handover:
> - **More is already backed than first thought.** These flip to **[FE-ONLY]** (no backend work): **#26
>   table tri-state** (`TableView.Occupancy` already exists — derive paused→Paused, occupancy≠null→Ordering,
>   else Free); **#24 menu-group reorder** (`PATCH /owner/menu-groups/:id` already applies `ZOrder`; FE
>   PATCHes the new order, one call per group, no batch route); **item image in #25** (`ItemInput/ItemView`
>   already carry `PhotoURL` — only the **menu-GROUP** image field is still missing).
> - **#15 best/lowest seller** — correct endpoint is **`GET /owner/reports/sales/items`** (not
>   `/owner/reports/items`); still FE-only.
> - **Smaller than described — plumbing over existing columns, not new features:** **#22 variation/side
>   sets** — the entire data layer exists (`db.VariationSet`/`db.SideSet` tables; repo
>   `CreateVariationSet/CreateVariation/CreateSideSet/CreateSide/ListVariationsForGroup/ListSidesForGroup`;
>   `ItemInput.VariationSetID/SideSetID` attach points; order pricing already consumes them) — **only the
>   owner HTTP routes + controller are missing.** Still high-impact. **#1 password** (`credentials.password_hash`
>   exists), **#2 2FA** (`credentials.totp_secret` + `backup_codes TEXT[]` exist), **#4 sessions**
>   (`sessions` table w/ `revoked_at` already exists), **#7 staff disable** (`users.status
>   CHECK(active|disabled)` + `UserView.Status` already exist) — all need **endpoints/fields only, no schema
>   change.**
> - **Confirmed valid as written:** #3, 5, 6, 8, 10, 11, 12, 13(plan/cycle), 14, 16, 17, 18, 19, 20, 21, 23,
>   28, 29, 30. (#8 `lastSeenAt` is a genuine new `users` column — `admin.operators` has one, `users` does
>   not. #18 — a payments route exists but returns per-**method** totals, so the itemized list is still a new
>   shape.)
> - **Product calls — all DECIDED by Feranmi 2026-12-19 (backend building; nothing left pending on him):**
>   - **#18 payments → NEW itemized endpoint** (not reuse the Finance → Sales archive). Rows: time, order,
>     method+detail, reference, amount (Money), status (successful/refunded/failed-retried); the 4 summary
>     cards stay on existing `PaymentSlice`.
>   - **#11 branch scoping → `branchIds[]`** (multi-branch per staff; Figma's invite is an explicit
>     multi-select). Add `branchIds []string` to `StaffInput` + expose on `StaffView`.
>   - **#29 tax toggles → 3 NEW global booleans** (`showPricesWithTaxIncluded`, `roundTaxToNearestNaira`,
>     `printTaxNumbersOnReceipts`) — must actually be READ (guest menu honors incl-tax; receipts honor
>     round + print-numbers), not just stored.
>   - **#30 preferences → two-phase:** (a) typed schema now (replace the `json.RawMessage` blob) so it saves
>     honestly; (b) wire the two behaviours as a fast-follow — guest tipping (checkout reads it + the %s) and
>     auto-accept orders. Cosmetic prefs stay save-only for v1. "Target prep time" here backs the
>     Avg-prep-time card (#16).
> - Backend will start on the unambiguous items and post an **`API.md` diff** to wire against as routes land.

## A. Settings · Security — almost entirely unbacked  ⚠️ biggest gap
`apps/owner/src/features/settings/tabs/security-tab.tsx` — the whole tab is local state + toasts today.
- **[ENDPOINT] Change password** — `POST /owner/account/password {current,next}`. No password *route* exists for the owner (only OTP login), but the **`credentials.password_hash` column already exists** (backend-confirmed) — so this is **endpoint-only, no schema change.** Figma has a full Current/New/Confirm form.
- **[ENDPOINT] Two-step verification** — enrol/disable authenticator app + SMS backup; issue/regenerate **backup codes**. Needs e.g. `POST /owner/account/2fa/totp/(enrol|verify|disable)`, `POST /owner/account/2fa/sms`, `GET/POST /owner/account/2fa/backup-codes`. No routes — but the storage is **already there** (`credentials.totp_secret` + `backup_codes TEXT[]`, backend-confirmed), so **endpoints-only.**
- **[ENDPOINT] "Staff and register" security rules** — persist three toggles: *Manager approval for refunds*, *Lock register when idle*, *New-device alerts*. Needs a business-security settings object (`GET/PATCH /owner/business/security`). None exist. (Refund-approval especially matters — it gates the staff refund flow.)
- **[ENDPOINT] Signed-in devices / sessions** — list the owner's active sessions and revoke one / "sign out of all other devices". JWTs are non-revocable in v1 (per [[servd-backend-decisions]]), but the **`sessions` table already exists with a `revoked_at` column** (backend-confirmed, commented "so signed-in devices can list+delete") — so this is **endpoints-only, no schema change.** Currently seeded (`DEVICES_SEED`). (Note: `/owner/branches/:id/devices` is *kitchen/register hardware*, a different concept.)
- **[ENDPOINT] Delete restaurant account** — `POST /owner/account/delete` (or request-deletion w/ email confirm). No route; UI just toasts "we'll email you".

## B. Settings · Profile — business fields missing
`apps/owner/src/features/settings/tabs/profile-tab.tsx`. `BusinessView`/`ProfileInput` today =
`{name, type, cuisine, timezone, currency}` (+ branch address/state/lga). Figma's Profile shows more:
- **[FIELD] Legal/registered name, business email, business phone** — add `legalName`, `email`, `phone` to `BusinessView` + `ProfileInput`. (Note: the owner *user's* email/phone exist on `UserView` via `/me`, but the *business* contact fields do not.)
- **[FIELD] Registration & tax** — `cacNumber` (RC number) + `taxId` on the business. Not present.
- **[FIELD/ENDPOINT] Business logo** — the **upload module exists** (`/owner/uploads` presign), so the image upload itself is **[FE-ONLY]** to wire; but persisting it needs a **[FIELD] `logoUrl`** on `BusinessView`/`ProfileInput`. Today both the logo Upload/Remove buttons just toast.
- **[FIELD] Currency editable** — currency is fixed at signup (NGN) and read-only; Figma shows a Currency selector. Low priority (single-currency today) but flagged.

## C. Settings · Staff — mostly backed, two real gaps
`apps/owner/src/features/settings/tabs/staff-tab.tsx`.
- **[FE-ONLY] "Change role"** — `PATCH /owner/staff/:id {roleId}` **already exists** (`StaffUpdateInput`). The UI currently toasts "not available yet" — this is a **frontend wiring gap, not a backend one.** (Flag for FE, not backend.)
- **[ENDPOINT] Disable / re-enable a staff member** — the **`users.status CHECK(active|disabled)` column already exists** and `UserView.Status` already exposes it (backend-confirmed). So this is **endpoint/wiring-only**: expose it on the owner `StaffUpdateInput` (e.g. `status`/`active *bool`) or add `POST /owner/staff/:id/(disable|enable)`. No schema change.
- **[ENDPOINT] Remove a staff member** — no `DELETE /owner/staff/:id`. UI toasts "not available yet".
- **[FIELD] Last active** — owner `StaffView` has no `lastSeenAt` (admin's `OperatorRow` does). Add `lastSeenAt *time.Time`. UI shows a placeholder ("Now", "5 mins ago").
- **[FIELD] Staff status counts** (All/Active/Invited/Disabled chips) — derivable once `status` exists; today derived from a placeholder.

## D. Settings · Roles — one field
`apps/owner/src/features/settings/role-editor-screen.tsx` (FLAG-28).
- **[FIELD] Role description** — `RoleInput`/`RoleView` have `{name,permissions,branchOnly}` only. Figma's New/Edit role has a "Description (optional)" field. Add `description string`. UI textarea is non-persisting today.
- Permission catalogue count: Figma label says "12", real catalogue is 14 — cosmetic, no change needed.

## E. Settings · Staff · Invite — branch scoping
`apps/owner/src/features/settings/invite-screen.tsx` (FLAG-33).
- **[FIELD] Per-staff branch scoping** — Figma's invite has a "Branches" multi-select ("they'll only see orders from these branches"). `StaffInput` has a single `homeBranchId`, not a set. Add `branchIds []string` (or document that `homeBranchId` + role `branchOnly` is the intended model and the multi-select is aspirational). UI shows a visual-only picker.

## F. Settings · Billing — contact + per-invoice plan
`apps/owner/src/features/settings/tabs/billing-tab.tsx`.
- **[ENDPOINT/FIELD] Billing contact** — Figma shows a "Billing contact" email + Change. No field on the subscription/billing view. Add `billingEmail` to the billing object + a way to update it. UI shows a placeholder email + toast.
- **[FIELD] Per-invoice plan name/cycle** — `InvoiceView` = `{amount,status,periodStart,periodEnd,pdfRef}`. The history can't label each row with the plan it was for, so the UI labels every past invoice with the *current* plan name ("Pro plan · Annual"). Add `planCode`/`planName` + `cycle` to `InvoiceView`.
- **[DATA/FE-ONLY] Invoice PDF** — `InvoiceView.PdfRef` **exists**; the UI already renders a ↓PDF link when it's non-null and toasts otherwise. Just needs real `pdfRef` values (and a resolvable URL). No new endpoint.

## F2. Settings · Taxes — preference toggles unbacked
`apps/owner/src/features/settings/tabs/taxes-tab.tsx`.
- The tax **rules table** (VAT / consumption tax / service charge) is fully backed (`/owner/taxes` CRUD + preview) — no gap there.
- **[FIELD] Three tax display/behaviour toggles** — *Show menu prices with tax included*, *Round tax to nearest naira*, *Print tax numbers on receipts* — are **local-only state** (`taxPrefs`), persisted nowhere. They need either fields on the tax/settings object or dedicated columns. (They also need to actually be *read* by the guest menu + receipt rendering — see the "stored-but-inert" note under Preferences.)

## F3. Settings · Preferences — persists as an opaque blob, nothing acts on it  ⚠️ subtle
`apps/owner/src/features/settings/tabs/preferences-tab.tsx` → `PUT /owner/business/settings`.
- The endpoint **exists**, but backend `SettingsView.Settings` is a raw **`json.RawMessage` blob** with **no schema and no behaviour** — it round-trips whatever the FE sends and nothing else in the system reads it. So these preferences **save but are inert**:
  - **Order alerts** (play sound / sound name / repeat every 30s / flag-late-after) — the kitchen/dashboard don't read them.
  - **Kitchen** (*Accept orders automatically* / *Print a ticket for every order*) — the order-placement + ticket flows don't consult them (orders aren't auto-accepted or auto-printed based on this).
  - **Tips** (*Let guests add a tip* + suggested tip amounts 5/10/15%) — the **guest ordering flow doesn't read this**, so tipping isn't actually enabled/disabled by it.
  - **Email notifications** (daily/weekly/payouts/news) — no email job reads these flags.
- **[ENDPOINT/FIELD] Suggested:** give the settings object a **typed schema** and make the relevant flows consume it — especially *auto-accept orders*, *print ticket*, and *guest tipping* (these are user-visible behaviours, not just display prefs). Until then, the whole Preferences tab is "looks saved, changes nothing." **Priority: Med-High** for the behavioural ones (tips, auto-accept), Low for cosmetic ones.

## G. Settings · Audit log — whole endpoint
`apps/owner/src/features/settings/tabs/audit-tab.tsx`, seed in `parts/audit-events.ts`.
- **[ENDPOINT] Owner audit log** — `GET /owner/audit` with filters (actor, action, date range) + pagination. The only `/admin/audit` route is the internal Servd-admin tool's (different scope/perms). The whole tab (1,204-event sample) is static seed data. Figma: Time / Person / Action / Details / Where columns, "who, when, where, kept 12 months".

## H. Dashboard — setup progress + reports-domain rollups
`apps/owner/src/features/dashboard/` (hooks in `api/use-dashboard.ts`, placeholders in `api/dashboard-placeholders.ts`).

### H.1 Onboarding / setup-progress — NO backend concept exists  ⚠️ (bigger than it looks)
The dashboard's **setup checklist and its progress are entirely synthesized on the client** — there is
**no onboarding/setup/progress endpoint anywhere in the backend** (verified: no `onboarding`/`setup`/
`checklist`/`progress`/`activation` route). Today each step's "done" state is faked:
- **`logo` step → hardcoded `done: true`.** There is no logo field and no signal, so the first step is simply always shown complete. (Resolved by the `logoUrl` field in §B — but see below, it needs more.)
- **`menu` / `tables` / `staff` steps → inferred from list length** (`GET /owner/menu-groups`, `/tables`, `/staff` each `.length > 0`). This is a **proxy, not real progress**: it flips to "done" the instant *one* row exists, can't represent a step the owner **skipped or dismissed**, can't represent **partial** completion, and can't power a **"dismiss / hide this card"** action (Figma shows the card as dismissable once setup is done — today it never clears because the logo signal is fake).
- **The checklist CTAs** just `navigate()` to the relevant screen — those work; it's the *state* that's unbacked.
- **[ENDPOINT] Suggested:** a real onboarding/activation object, e.g. `GET /owner/onboarding` → `{ steps: [{id, done, completedAt}], dismissed: bool, completedCount, total }` + `POST /owner/onboarding/dismiss` (and optionally per-step `POST /owner/onboarding/steps/:id/skip`). The backend owns which steps count as done (incl. logo) and whether the whole card is dismissed, instead of the FE guessing from row counts. **Priority: High** — it's the home screen's primary call-to-action and currently can't be trusted or dismissed.

### H.2 Reports-domain rollups (the stat tiles)
- **[FE-ONLY] Best / lowest selling item** — the report module's `ItemSalesView` **already has `Top`/`Lowest`**, at **`GET /owner/reports/sales/items`** (backend-corrected path). So the dashboard's best/lowest-seller cards can be **wired to the existing endpoint** — no backend work, just FE. (Currently a placeholder because the dashboard doesn't call the items report.)
- **[FIELD] Average prep time** — no prep-time aggregate anywhere (`SummaryView` has none). Needs a prep-duration rollup (per-order kitchen-time → average). Add to `SummaryView` or a small `GET /owner/reports/prep`. Shown as "18 mins" placeholder on dashboard AND reports-summary.
- **[DATA] Owner greeting first name** — needs an authenticated `/me` session in mock mode; real backend already returns `UserView.Name`. No backend change — mock/session plumbing only.

## I. Reports (×5) — item/payment/prep breakdowns
`apps/owner/src/features/reports/`.
- **[FIELD] Item category** — `ItemSales` = `{itemId,name,qty,orders,gross}`, no category. The summary "Category" column + the sales "By category" toggle need a `category`/`categoryId` on each item-sales row (join to the item's category). Placeholder `ITEM_CATEGORY` map today.
- **[ENDPOINT] Itemized payments list** — reports returns `PaymentSlice` (method → totals) only; there's no per-payment/per-order list. Reports → Payments "Recent payments" table (Time/Order/Method/Reference/Amount/Status) is **sample data derived from the orders report**. Needs `GET /owner/reports/payments` (itemized) — or reuse the Finance → Sales archive if that's the intended source. (FLAG-21.)
- **[FIELD] Refunds & discounts per item** — the sales report's Refunds/Net/Discounts-by-item columns have no per-item breakdown (`SummaryView` has aggregate `Discount` only, no refunds field at all). Add per-item refund/discount, and a top-level `Refunds` money field. Placeholder slice of gross today.
- **[FIELD] VAT vs service-charge split** — summary has `Tax` + `ServiceCharge` aggregates (good), but the sales report shows them as "VAT collected (7.5%)" / "Service charge (5%)" — fine if those are the only rates; flag if multi-rate is coming.
- **[FIELD] Monthly series** — `SalesPoint` is **day-level only** by design. Figma's reports chart shows a monthly combo (bars + trend, year dropdown). Kept an honest day-level chart. If the monthly view is wanted, add a monthly-granularity sales series endpoint.
- **[ENDPOINT] CSV / report export** — several screens show a "Download CSV" / "Export report" button with no export endpoint. Needs `GET /owner/reports/*/export` (or a generic export). Visual-only today.
- **Waiter calls** — `WaiterCallStat` has `{calls,completed,avgResponseSecs}` but Figma's by-waiter card also shows **[FIELD] Fastest response** and **[FIELD] area/zone** per waiter, and **[FIELD] "Most calls from" (table origin)** — `ReasonStat` doesn't carry table origin. All placeholders.

## J. Menu — variations/add-ons + reorder + photos
`apps/owner/src/features/menu-group/`, `menu-add-manual/`, `menu-ai-snap/`.
- **[ENDPOINT] Variation sets & side sets (add-ons)** — the single biggest menu gap (FLAG-15), but **smaller than first described** (backend-confirmed): the **whole data layer already exists** — `db.VariationSet`/`db.SideSet` tables; repo `CreateVariationSet/CreateVariation/CreateSideSet/CreateSide/ListVariationsForGroup/ListSidesForGroup`; `ItemInput.VariationSetID/SideSetID` attach points; and order pricing already consumes them. **Only the owner HTTP routes + controller are missing.** `MenuItemInput` sends `variationSetId`/`sideSetId` as null today because the owner can't create a set. Unblocks: the **Add-ons tab** (always empty), the dish editor's **Variations/Add-ons tables** (dropped at publish), the "3 sizes / 2 add-ons" sub-lines, and AI-Snap's add-on columns. Still High priority.
- **[ENDPOINT] Category rename / hide / reorder** — categories can be created but not updated once created (no update/reorder route surfaced to the owner). The Categories tab can't rename/hide/reorder. (Add `PATCH /owner/menu-groups/:id/categories/:cid` + reorder.)
- **[FE-ONLY] Menu-group reorder** — **already backed** (backend-confirmed): `PATCH /owner/menu-groups/:id` already applies `ZOrder`. The FE just PATCHes the new order (one call per group — no batch endpoint). The drag-handle is presentational today; wiring it is **FE-only.**
- **[FE-ONLY / FIELD] Dish & menu-group photos** — **item image is already backed**: `ItemInput`/`ItemView` carry **`PhotoURL`** (backend-confirmed), and the **upload module exists** — so dish thumbnails are **FE-only** (wire upload → set `PhotoURL`). Only the **menu-GROUP image is still missing** → add a **[FIELD] `imageUrl`** on the menu-group DTO.
- **[FIELD] "On N tables · {locations}" sub-line** on menu groups — no table-placement count/locations on a menu group. Omitted today.

## K. Tables & QR — status tri-state + QR image
`apps/owner/src/features/tables/`.
- **[FE-ONLY] Table status tri-state** — **already derivable** (backend-confirmed): `TableView.Occupancy` already exists (live open-session overlay, distinct from `Status`). The UI derives the tri-state itself — *paused* → **Paused**, *occupancy ≠ null* → **Ordering**, else **Free**. FE wiring, no backend work.
- **[FIELD] Per-table menu-group scoping display** — tables can be scoped to menu groups (PATCH exists) but mock tables aren't scoped, so the UI shows "All menus". Data-only.
- **[DATA] QR image** — `/tables/:id/qr` exists; the View-QR drawer shows a QR *placeholder* over the real URL. Confirm the QR endpoint returns a render (SVG/PNG) or that the FE should render from the URL.

## L. Finance — mostly backed
`apps/owner/src/features/finance/`.
- **[FE-ONLY] Sale receipt download** — the sale drawer's "Receipt download" toasts "not wired up yet". Needs either a receipt endpoint or client-side generation; low priority.
- Payouts, balance, accounts, resolve-account, request/approve/reject all have real endpoints — **no gaps**.

## M. Menu wizards / AI-Snap — supporting gaps
- **[FE-ONLY] Uploads (AI-Snap photos, dish photos)** — `/owner/uploads` presign exists and is wired for AI-Snap; same mechanism should serve dish/logo photos (see B, J).
- **AI-Snap variations/add-ons columns** — same root cause as J (no variation/side-set persistence). AI-Snap review extracts name/price/confidence/flags only.

---

## Summary table (for triage)

| # | Domain | Gap | Type | Priority |
|---|--------|-----|------|----------|
| 1 | Security | Change password | ENDPOINT | High |
| 2 | Security | 2FA (TOTP + SMS + backup codes) | ENDPOINT | Med |
| 3 | Security | Business security toggles (refund approval / idle lock / device alerts) | ENDPOINT | High (refund-approval gates staff refunds) |
| 4 | Security | Session list + revoke / sign-out-others | ENDPOINT | Med |
| 5 | Security | Delete restaurant account | ENDPOINT | Med |
| 6 | Profile | legalName / email / phone / cacNumber / taxId / logoUrl fields | FIELD | High |
| 7 | Staff | Disable/enable + remove staff | ENDPOINT/FIELD | High |
| 8 | Staff | `lastSeenAt` on StaffView | FIELD | Low |
| 9 | Staff | **Change role** | FE-ONLY (already backed) | — (FE task) |
| 10 | Roles | `description` on RoleInput/RoleView | FIELD | Low |
| 11 | Invite | per-staff branch scoping (`branchIds`) | FIELD | Med |
| 12 | Billing | billing contact email | FIELD/ENDPOINT | Med |
| 13 | Billing | per-invoice plan/cycle + real pdfRef | FIELD/DATA | Low |
| 14 | Audit | owner audit log endpoint | ENDPOINT | High |
| 15 | Dashboard | **best/lowest seller** (use existing `GET /owner/reports/sales/items`) | FE-ONLY | — (FE task) |
| 16 | Dashboard/Reports | average prep time rollup | FIELD/ENDPOINT | Med |
| 17 | Reports | item category on ItemSales | FIELD | High |
| 18 | Reports | itemized payments list | ENDPOINT | Med |
| 19 | Reports | per-item refunds/discounts + top-level refunds | FIELD | Med |
| 20 | Reports | CSV/report export | ENDPOINT | Med |
| 21 | Reports | waiter-calls: fastest / area / "most calls from" | FIELD | Low |
| 22 | Menu | **variation/side sets (add-ons)** — data layer exists; **owner HTTP routes + controller only** | ENDPOINT | High (unblocks 4 UI areas) |
| 23 | Menu | category rename/hide/reorder | ENDPOINT | Med |
| 24 | Menu | menu-group reorder — **already backed** (`PATCH …:id` applies `ZOrder`) | FE-ONLY | — (FE task) |
| 25 | Menu | **menu-GROUP** `imageUrl` (item `PhotoURL` already backed — FE wires uploads) | FIELD/FE-ONLY | Med |
| 26 | Tables | status tri-state — **derivable from existing `TableView.Occupancy`** | FE-ONLY | — (FE task) |
| 27 | Finance | sale receipt download | ENDPOINT | Low |
| 28 | Dashboard | **onboarding/setup-progress endpoint** (steps done + dismiss; today faked from row-counts + hardcoded logo step) | ENDPOINT | High |
| 29 | Taxes | 3 tax display/behaviour toggles (price-incl / round / print numbers) persist nowhere + aren't read by menu/receipts | FIELD | Med |
| 30 | Preferences | settings blob is schema-less & **inert** — tips, auto-accept orders, print-ticket, email notifications save but nothing reads them | FIELD/behaviour | Med-High (tips + auto-accept are user-visible behaviours) |

**Not a backend gap (FE wiring tasks, listed so they aren't double-counted):** #9 change-role, #15 best/lowest seller, #24 menu-group reorder (`ZOrder` PATCH exists), #26 table tri-state (`TableView.Occupancy` exists), item image in #25 (`ItemInput/ItemView.PhotoURL` exists), logo/dish/photo *upload* (module exists), invoice PDF link (field exists).

**Product calls — ALL DECIDED (Feranmi, 2026-12-19), backend building:** #18 → new itemized payments endpoint · #11 → `branchIds[]` (multi-branch per staff) · #29 → 3 new global tax booleans (and actually read them) · #30 → typed preferences schema now + wire tips & auto-accept as fast-follow. Nothing left pending on Feranmi.

### ⚠️ Pattern to watch (why "looks backed" ≠ "is backed")
Several screens *render* fine and even *persist*, but the data behind them is **synthesized client-side or inert**:
- **Dashboard setup progress** — derived from "does any menu/table/staff row exist?" + a hardcoded logo step; no real progress object (#28).
- **Preferences** — PUTs to a real endpoint, but the backend stores an **opaque JSON blob it never reads**; the toggles change nothing downstream (#30).
- **Taxes toggles** — local-only, never sent (#29).
- **Security tab** — entirely local state (password/2FA/devices/toggles/delete), nothing persists (#1–5).
When reviewing, the test isn't "does the screen work?" — it's "if I flip this, does the *system* behave differently?" For the above, today the answer is no.

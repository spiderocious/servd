# QA Execution Report — Owner app (TS1 pass)

**Date:** 2026-12-20
**Tester:** TS1 [eebbc5]
**Env:** owner dev :5174 (`VITE_USE_MOCK=false`, API→:8090), seeded `servd_dev` (now migrated v15→v26, 216 businesses)
**Auth:** owner has **no in-app login** (O-00). Session injected for Mode-1 via `--init-script` seeding `localStorage['servd.refreshToken']` with a real token from a scripted signup (OTP 000000) before page JS — the app's own restore flow (`/auth/me`→refresh) then establishes the session exactly as prod would. Rig method flagged to coordinator.
**Screenshots:** `web/qa-ts1/screenshots/owner/`

---

## Summary

| Area | Passed | Failed | Notes |
|------|--------|--------|-------|
| Session restore (O02 part a) | 1 | 0 | Restore from persisted refresh → authed dashboard. |
| Tables & QR — create (O04) | 1 | 0 | **O04 fix CONFIRMED** — create → 201. |
| Cross-cutting (Mode 2) | clean | — | 0 Tailwind-in-screens, onError all at call sites. |

---

## Confirmed fixes (independent verification)

### O04 — owner can now create a table ✅ CONFIRMED FIXED
Repro (in-browser): dashboard → Tables & QR (empty state "No tables yet. Add your first table…") → "New table" → filled name "TS1-T1" → "Add table".
- **`POST /api/v1/owner/tables` → 201** (HAR-verified on :8090). Previously broke (no real branchId sent).
- Followed by `GET /owner/tables` → 200 (cache invalidation re-read).
- Table appears in the list: "TS1-T1 / Active / 4 seats / All menus / View QR". Toast **"TS1-T1 added"**.
- Screenshots: `tables-initial.png` (empty state), `tables-new-modal.png` (form), `table-created-201.png` (success).

### O02 — session restore on load ✅ CONFIRMED (part a)
With a persisted refresh token, the owner app boots straight to `/owner/dashboard` authed. Verified the restore flow runs: `/auth/me` (401) → single-flight `/auth/refresh` → access token minted → user resolved; the **refresh token rotates and the NEW one persists to localStorage** (observed seed `0XPxsBmUxm2Z…` → persisted `_nBGxD3yk13n…`). The `restoredRef` once-per-load latch (auth-context.tsx:35) and 3s doRefresh cache (the O02 fix) are present and correct by inspection.
- **Part b (multi-reload StrictMode race) — NOT browser-isolated.** My `--init-script` rig re-seeds the *original* (now-consumed) token on every reload, which forces a logout that is a RIG ARTIFACT, not the app. A clean "plain reload keeps session" browser test needs a rig that lets the app's own rotated token persist across reload (the init-script clobbers it). Flagging: O02 part-a confirmed live; part-b confirmed by code only. Recommend the coordinator's own browser-verify (a real accounts-app round-trip, or mock mode where the rotated token isn't re-clobbered) for the definitive part-b sign-off.

---

## Cross-cutting (Mode 2 — source)

| Check | Result |
|-------|--------|
| Tailwind utilities in screens (§3: zero) | **0** ✅ |
| lucide direct imports | 0 ✅ |
| console.log | 0 ✅ |
| `any`/`as any` | 1 (in a comment — false positive) |
| `useMutation` without onError | 7 files flagged → **FALSE POSITIVE**: error handling is at call sites (`run()` in orders-screen.tsx:136 with success+error toasts + busyId double-submit guard; 18+ settings `.mutate({onError: toast})`). Investigated & cleared. |

### O01 — fabricated dashboard metrics shown as real ✅ CONFIRMED (Mode-1, P2)
On a **brand-new business with 0 orders / ₦0 gross sales**, the dashboard renders fabricated metrics **as real, with NO "sample/demo/placeholder" marking**, directly beside the honest zero KPIs:
- Honest: "Gross sales **₦0**", "Number of orders **0**", "No sales in this period yet." ✓
- **Fabricated-as-real** ❌:
  - "Avg prep time **18 mins** · 2 mins faster than yesterday" (impossible — 0 orders, no "yesterday")
  - "Best selling item: **Catfish peppersoup · ₦311,939.32 · 124 orders this week**" (business has never taken an order)
  - "Lowest selling item: **Rabbit peppersoup · ₦39,999.32 · 6 orders**"

The contradiction sits inches apart ("0 orders / ₦0" next to "124 orders / ₦311,939.32"). An owner cannot tell which numbers are real → **misleading data shipped to every account.** Matches ledger O01 (TS2). Source: `dashboard/api/dashboard-placeholders.ts`. **Fix:** either wire these tiles to a real reports endpoint, or render an explicit empty/"no data yet" state for avg-prep + best/lowest seller when there are no orders (never show hardcoded figures as live). Screenshot: `dashboard-O01-fake-metrics.png`.

---

## Observations (minor)
- A trailing "Not found." appears in `innerText` on BOTH /owner/tables and /owner/dashboard, but a DOM scan for a leaf element with that text returns `[]` — so it is **not visibly rendered** (hidden/portal element, likely a NoRoute/toast default). Not user-facing; noted, not filed.
- "View QR" from a freshly-created table (no published menu) navigates to the guest menu URL which then shows the guest "Couldn't load the menu" network-error screen — same G01-family path (403 for a not-yet-active table). Worth confirming the owner-side QR preview vs the guest-side experience separately.

---

## Pending (owner)
- O01 dashboard render check (do fake seller/prep tiles read as real?).
- Full Mode-1 sweep: Orders board (start/ready/serve/void/cash transitions + double-submit guard), Menus (create group/item — TS2 confirmed works), Finance/payouts, Reports, Settings tabs (roles/taxes/billing/security), break-it inputs on owner forms.

---

## Deep-owner pass (2026-12-20, live) — Orders / Menus / Finance / Reports / Settings

Driven on the same live owner session (biz "TS1 Owner Rig", 0 orders / ₦0 — a true empty business). SPA nav used for in-app moves (full-page `open` hits the token-rotation reload artifact).

### Coverage + results
| Area | Route | Result | Notes |
|------|-------|--------|-------|
| Orders | `/owner/orders` | PASS | Honest empty — Incoming/Preparing/Ready/Served all 0, "No new orders right now. They'll show up here as guests order." |
| Menus | `/owner/menu` | PASS | Honest empty — "You don't have a menu yet", helpful CTA ("Create your first menu, like Lunch, Dinner or Drinks"). |
| Finance · Sales | `/owner/payouts` | PASS | **Total sales ₦0.00 / Gross ₦0.00** — real zeros, NOT fabricated. Clear copy. |
| Finance · Payout requests | `/owner/payouts/requests` | PASS | "Available balance ₦0.00", "No payouts yet", Request-payout CTA. |
| Finance · Payout accounts | `/owner/payouts/accounts` | PASS | "No payout accounts yet", Add-account CTA. |
| Reports · Summary | `/owner/reports` | **FAIL → O05 (P2)** | See below. |
| Reports · Sales / By order / By payment / Waiter calls | `/owner/reports/{sales,orders,payments,waiter-calls}` | PASS | All honest/empty; 4 distinct detail screens render correctly. |
| Settings | `/owner/settings` | PASS (coverage) | Rich tab set present: Profile / Preferences / Taxes / Billing / Staff / Roles & Permissions / Security / Audit log. (Tabs not yet individually exercised.) |

### O05 (P2) — Fabricated "Average prep time" leaks into Reports Summary
`/owner/reports` shows honest zeros for every real KPI (No. of sales 0, Total sales ₦0, Items sold 0) **except** the **"Average prep time"** tile, which renders a hardcoded **"18 mins / 2 mins faster than the week before"** on a **zero-order** business.
- Source: [reports-summary-screen.tsx:174-179](apps/owner/src/features/reports/reports-summary-screen.tsx#L174-L179) — literal `value="18 mins"`; the code comment admits *"Avg prep time: no backend field — placeholder, flagged in FIGMA-PASS-2.md."*
- Same documented placeholder as the dashboard O01 (`DASHBOARD_PLACEHOLDER.avgPrep`). This is the **second** surface (dashboard + reports) showing a fabricated prep figure next to honest zeros.
- **Go-live impact:** Reports is the "how is my restaurant doing" surface; a fake "18 mins, 2 mins faster" there is more misleading than on the dashboard. Needs a "—/no data yet" fallback until the backend field exists. Known gap, not a regression.

### O06 (P2) — Payout request: client does not enforce the balance cap it documents
`RequestPayoutModal` ([payout-dialogs.tsx:24-61](apps/owner/src/features/finance/widgets/payout-dialogs.tsx#L24-L61)) is documented *"capped at the available balance"* (line 24) but the client only guards `!accountId || amountMinor <= 0` (lines 50-53). It does **not** cap `amount` at `balance.available`. A user with a verified account and e.g. ₦100 available could enter ₦999,999 and the client would POST `{accountId, amountMinor}` to `POST /owner/payouts`.
- Confirmed behaviour live: with **no payout account**, submitting an over-balance amount correctly short-circuits on the `!accountId` guard (toast "Choose an account and enter an amount.", no POST) — so the no-account path is safe.
- **Gap:** the balance cap itself is unenforced client-side; the UI comment claiming it exists is misleading. Server must be the real guard. **Backend-verify handoff:** confirm `POST /owner/payouts` rejects `amountMinor > available` (expect an SV-PAYMENT / SV-PAYOUT insufficient-balance code). If the server also doesn't cap it, this is a money-safety hole, not cosmetic.

### Rig note
agent-browser drops the page to `about:blank` after some modal submit/confirm transitions (seen on payout submit and waiter end-shift). This is a rig instability, not an app bug — findings above were confirmed from source + network, not the post-transition DOM.

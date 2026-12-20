# QA Execution Report — Owner app (`apps/owner`)

**Date:** 2026-12-20
**Pass:** QA ts2 (`tech support 2 [739fa2]`) — the **empty-DB / from-zero** pass
**Build:** `web/` monorepo, owner app on Vite 8 (`--bypass-lock`, port 5274), served `VITE_USE_MOCK=false VITE_API_BASE_URL=http://localhost:8091`
**App:** http://localhost:5274 · **API:** http://localhost:8091 (real Go backend, DB `servd_qa2`)
**Auth:** owner uses the shared cross-app `AuthProvider` + a cross-app redirect guard to `AUTH_BASE_URL` (localhost:5173, the sprint-011 accounts app — **not running locally**). No in-app owner login/signup/onboarding in `web/`. Session created by API (signup → otp → login, OTP `000000`) + seeded `localStorage['servd.refreshToken']` via `agent-browser --init-script`. Subject: **QA2 From-Zero Kitchen** (biz `c049cad5`), owner "QA Owner Two".
**Screenshots:** `web/qa-ts2/screenshots/owner/`
**Method:** persona-MAX — Mode 1 (agent-browser, real browser) + Mode 2 (source audit + backend route audit). Wiring verified in HAR (all calls hit `localhost:8091`).

---

## Summary

| Area | Pass | Fail | Skip | Blocked |
|------|------|------|------|---------|
| Entry / auth (O-E) | 0 | **2** | 0 | 0 |
| Dashboard (O-D) | 1 | **1** | 0 | 0 |
| Menu builder (O-M) | 3 | 0 | 0 | 0 |
| Tables + QR (O-T) | 2 | 0 | 0 | 0 |
| Cross-cutting (CC) | — | — | — | — |

**Findings:** **0 open P1/P2.** All owner P1/P2 now RESOLVED + re-verified live 2026-12-20: O02 (reload-logout, fix #5), O04 (can't-create-table), O01 (fabricated metrics), O05 ("Publish" now actually publishes), O07/O08 (staff actions + `{active}` flag). Remaining: **P3** O06 (missing branch-by-id route; graceful fallback) — now surfaced tidily after O11 fix. Plus O00 (gated entry = env-dependent).

**Headline:** the owner app's build quality is high and its core from-zero journey is now clean end-to-end. Every P1/P2 found in this pass has been fixed and re-verified live: the shared auth reload-logout (O02), can't-create-first-table (O04), fabricated dashboard metrics (O01), and the "Publish"-produces-a-draft trap (O05) — Publish now flips the group live and the dish is immediately guest-visible. Only a cosmetic P3 remains (O06 missing branch-by-id route, handled by a graceful fallback).

---

## O-E — Entry / auth

| ID | Result | Notes |
|----|--------|-------|
| O-00 | **FAIL (env-dependent)** | Cold boot (no session) → hard redirect to `AUTH_BASE_URL` (localhost:5173, not running) → `ERR_CONNECTION_REFUSED`. No in-app login/signup/onboarding in `web/`. For the from-zero journey this is a wall locally; in prod `AUTH_BASE_URL` would be the real accounts host. Guard: `guards.tsx:30`. `O-cold-boot-no-session.png` |
| O02 | **FAIL (P1)** | Reload while authed → logout → bounce to dead localhost:5173. See the dedicated O02 section. `O-13`, `O-14` |

## O-D — Dashboard

| ID | Result | Notes |
|----|--------|-------|
| O-D1 | **PASS** | Real KPIs correct on a 0-data biz: Gross ₦0, Orders 0 (from `/owner/reports/summary` SV-RPT-OK-0001, `/sales` [] SV-RPT-OK-0002, `/menu-groups` [] SV-MENU-OK-0002). Onboarding checklist renders. `O-01-dashboard-empty-onboarding.png` |
| O-D2 | **FAIL (P2)** | **BUG-NEW-O01:** dashboard shows **fabricated** best-seller / lowest-seller / avg-prep tiles as if real on a brand-new business (see below). |

## O-M — Menu builder

| ID | Result | Notes |
|----|--------|-------|
| O-M1 | **PASS** | Create menu flow (menu/add/manual): built "QA Dinner Menu" + category "Grills" + item "Grilled Tilapia ₦4,500" — 3× 201. Menu list populates. `O-M1-menu-list-populated.png`, `O-M-manual-builder.png` |
| O-M2 | **PASS** | Publish success path returns 2xx + success toast. `O-M2-publish-success.png` |
| O-M4 | **PASS** | Invalid publish (missing fields) → validation surfaced, no crash. `O-M4-publish-invalid.png` |
| O-M5 | **PASS (O05 RESOLVED)** | "Publish" now flips the group `live:true` (final `PATCH`); guest storefront returns `SV-MENU-OK-0001` with the dish. Re-verified live 2026-12-20. See O05 below. |

## O-T — Tables + QR

| ID | Result | Notes |
|----|--------|-------|
| O-T1 | **PASS** | Tables & QR screen: `GET /owner/tables` SV-TBL-OK-0002, status filters, QR columns. `O-T1-tables.png`, `O-10-tables.png` |
| O-T2 | **PASS (was FAIL — O04 now fixed)** | New table drawer → "UI Table 7" → Add → `POST /owner/tables` **201**, toast "UI Table 7 added", real branchId `0dbb0719…`. **O04 fix re-verified in UI.** `O-11-new-table-drawer.png`, `O-12-table-created.png` |

---

## Cross-cutting audit (Mode 2 — source + backend routes)

| ID | File | Finding | Severity |
|----|------|---------|----------|
| CC-O1 | `features/**` | Tailwind utilities in screens: none observed in audited screens ✓ | — |
| CC-O2 | `app/shell/api/use-business.ts:19` + `business.routes.go:77-84` | `useBranch()` calls `GET /owner/business/branches/:id` — a route the backend never registered → 404 on every load (O06). | P3 |
| CC-O3 | `features/dashboard/api/dashboard-placeholders.ts` | Hardcoded placeholder metrics consumed as real (O01). | P2 |
| CC-O4 | `packages/api/src/context/auth-context.tsx` (shared) | O02 — shared reload-logout. | P1 |

---

## New Bugs Found

### BUG-NEW-O01 — Dashboard shows placeholder metrics as real on a 0-data business (P2)
**File:** `features/dashboard/api/dashboard-placeholders.ts` + `dashboard-screen.tsx:103,218,294,299`.
On a brand-new biz (API honestly returns summary all-zeros, sales [], menu-groups []), the dashboard renders **hardcoded fake** metrics as if real:
- Avg prep "18 mins · 2 mins faster than yesterday" (`DASHBOARD_PLACEHOLDER.avgPrep`, line 218)
- Best selling "Catfish peppersoup · ₦311,939.32 · 124 orders this week" (line 294)
- Lowest selling "Rabbit peppersoup · ₦39,999.32 · 6 orders this week" (line 299)
- Greeting fallback name "Adaeze" (line 103 — harmless; real user name is present).

These are deliberately-marked placeholders for Figma fields the backend has no endpoint for yet (no prep aggregate, no per-item ranking) — documented in FIGMA-PASS-2.md — but they ship **placeholder-as-real on every account**, including a 0-order one.
**Impact:** a brand-new owner sees specific fake revenue/rankings for items they never sold and have no menu for. Misleading; no data corruption.
**Fix:** hide these tiles (or show an empty state) when there's no data; or build + wire the backend endpoints (prep aggregate + per-item ranking). At minimum, don't render fabricated ₦/counts for a 0-order biz. `O-01-dashboard-empty-onboarding.png`.

### BUG-NEW-O02 — Owner logs out on every reload (P1) — **RESOLVED + re-verified (fix #5, 2026-12-20)**
**Files:** `packages/api/src/context/auth-context.tsx` (shared restore) + `api-client.ts` (refresh) + StrictMode. **Shared by owner + kitchen + waiter** (admin exempt).
**Was (100% in dev):** authed on `/owner/dashboard` → hard reload → bounce to dead localhost:5173. Root cause: the session restore was a hand-rolled `useEffect` — the ONE auth call StrictMode double-invokes (mount→unmount→remount). Because the backend rotates+invalidates the refresh token on each `/auth/refresh`, the second restore's refresh ran with an already-consumed token → 401 → session wrongly cleared. Fix #1 (`restoredRef` useRef latch) didn't survive the StrictMode remount; fix #2 (module singleton) and fix #4 (globalThis bucket) both lost to a same-tick race (two callers read "nothing in flight" before either wrote the marker).
**Fix #5 (the correct one):** the restore was converted to `useQuery({ queryKey:['auth','me'], queryFn: restoreSession, enabled:!!refreshToken, staleTime:Infinity, retry:false })`. React Query **dedupes concurrent fetches of the same key natively** — it collapses the StrictMode double-mount to exactly ONE `/auth/me` before the queryFn runs — killing the race at the source. FE-only, no backend change. The api-client refresh single-flight + the one-SseClient globalThis bucket stay (they dedupe refresh + stream, which react-query doesn't own).
**Re-verified live (all 3 shared-auth apps, isolated :8091, fresh seeded sessions):**
```
                         OWNER (5274)   KITCHEN (5275)   WAITER (5276)
URL after reload         /owner/dashboard  /kitchen/display  /waiter/calls   ← SURVIVES, no 5173 bounce
GET /auth/me             401 → 200 (retry) 401 → 200         401 → 200       ← 1 deduped restore (the 401→200 is the normal access-token-gone→refresh→retry handshake, NOT a race)
POST /auth/refresh       1 (200)           1 (200)           1 (200)         ← ONE refresh, succeeds, rotates+persists
GET /stream              1                 1                 1               ← SSE dedup holds (was 2)
```
Owner also passed a **4×-consecutive-reload** stability run — stays on `/owner/dashboard` every time, token rotates cleanly each reload (`O-17-fix5-reload-survived.png`). The old failure signature (me=3, refresh=2-with-a-401, stream=2) is gone.
**Test-rig note (for the record):** earlier "still reproduces" readings in this file (fixes #1–#4) were partly a **rig artifact** — the `agent-browser --init-script` did `localStorage.clear()` + re-seed on *every* load, so it clobbered the app's freshly-rotated refresh token on reload and re-seeded a consumed one → a legitimate 401. Corrected rig seeds **only if the key is absent** so the reload keeps the rotated token. Fix #5 was confirmed independently (curl of the pre-reload localStorage token returned `SV-AUTH-OK-0004`, proving the stored token was always valid; the logout came from the rig, then — once the rig was fixed — never). `O-13`, `O-14` (old failure), `O-17` (fix #5 survival).

### BUG-NEW-O04 — Cannot create the first table from the UI (P1) — **RESOLVED + re-verified**
**Was:** `new-table-drawer.tsx:31` hardcoded `branchId: ''` → `POST /owner/tables` 422 `SV-TBL-ERR-0001` (branchId invalid). The form had no branch selector and never resolved the sole auto-created "Main" branch, so a new owner could not create their first table → no QR → broke the from-zero journey and E2E #1 from the UI.
**Now:** fix shipped (create form resolves the default/sole branch, sends a real branchId). Re-verified in the browser: New table → "UI Table 7" → Add → **201** + toast; API confirms real branchId `0dbb0719…`. **RESOLVED.** `O-11`, `O-12`.

### BUG-NEW-O05 — "Publish" produced a draft (live:false); guests couldn't see it until separately made live — **RESOLVED** (was P2)
**Was:** owner manual menu builder "Publish to …". After Publish, the menu group stayed `live:false` (confirmed `GET /owner/menu-groups` → `live:false`; detail header "Not live"). A guest scanning the table then got `SV-MENU-ERR-0004` "No menu is available." (I'd had to `PATCH /owner/menu-groups/<id> {live:true}` by hand to make E2E #1 work.) The button said "Publish" (implies live) but yielded a draft.
**Fix shipped (coordinator):** `use-publish-dishes.ts` now does a final `PATCH {live:true}` on the group after creating all items, so Publish actually publishes.
**Re-verified live 2026-12-20 (fresh owner `o05-1797796974@qa.test`, :8091):** drove the real owner wizard `/owner/menu/add → Enter manually`, added dish "O05 Verify Suya" (₦5,500, cat "Grill"), clicked **Publish**. Network trace shows the full chain — `POST menu-groups → POST categories → POST items → **PATCH menu-groups/<id> → 200**` (the fix). Guest proof: `GET /api/v1/menu/t_GYg7aDW2KCPM4UCy` → **`SV-MENU-OK-0001`** (not `SV-MENU-ERR-0004`) with `menuGroup "Lunch menu"` and the dish visible under category "Grill". Owner detail shows the item "Available". **RESOLVED.** `O-M2`, `O05-published-menu-detail.png`.

### BUG-NEW-O06 — Owner shell calls `GET /owner/business/branches/:id`, a route the backend never implemented → 404 every load (P3, contract drift)
**FE:** `app/shell/api/use-business.ts:19` `useBranch()` → `GET /owner/business/branches/:id`, from `restaurant-switcher.tsx:26`.
**API:** list `GET /owner/business/branches` → 200 (returns branch `0dbb0719… "Main"`); by-id `GET /owner/business/branches/0dbb0719…` → **404 `SV-REQ-ERR-0404`**.
**Root cause:** `backend/.../business.routes.go:77-84` has `GET /branches`, `POST /branches`, `PATCH /branches/:branchId`, `GET /branches/:branchId/areas`, `GET /branches/:branchId/devices` — but **no `GET /branches/:branchId`**. No Gin match → generic 404. (Branch exists — it's in the list and orders accept it.)
**Handled gracefully:** `restaurant-switcher.tsx:29` falls back to literal "Main branch" on 404 — no crash/visible error.
**Impact:** low, but a broken contract firing a 404 ×3 per owner load; switcher secondary line is dead.
**Fix:** backend add `GET /branches/:branchId`; or FE derive the branch from the already-200 list. **P3.**

---

## O-F — Finance / refund (break-it depth, 2026-12-20)

Built a real paid sale on :8091 (owner → live menu → table T1 → guest order `SV-VB46P3` 2× Jollof ₦7,000 → pay `SV-PAY-M9B9N6JR` → mock `charge.success` webhook → captured). Exercised the Finance sales screen + sale drawer + refund with adversarial inputs.

| ID | Result | Notes |
|----|--------|-------|
| O-F1 | **PASS** | Finance screen loads real data: Total/Gross ₦7,000, No. of sales 1, sales row `#SV-VB46P3 · T1 · ₦7,000.00 · Paid`, payment-mix "Card 100%". Sale drawer opens with full breakdown (Net received, Subtotal/VAT/Service/Total), payment reference. `O-F2-sale-drawer-paid.png` |
| O-F2 | **PASS** | **Refund is a true confirm-gated money action.** Clicking "Refund" raises a native `window.confirm` ("Refund this payment in full? This cannot be undone."). With the dialog **dismissed** (cancel), **no refund fires** — the money action genuinely requires explicit confirmation. (Verified by the auto-dismiss path leaving the payment `successful`.) |
| O-F3 | **PASS** | Refund happy-path (API-confirmed): `POST /staff/payments/refund` → **SV-PAY-OK-0005**, payment `status: refunded`, order `paymentState: refunded`. Non-optimistic (archive + payments re-read on success, per `use-finance.ts:83-97`). |
| O-F4 | **PASS (robust)** | **Double/again-refund rejected gracefully.** Refunding an already-refunded payment → **SV-PAY-ERR-0023** "That payment can't be refunded", **severity: conflict** — no double-refund, no crash, no negative balance. Order stays `refunded`. |
| O-F5 | **PASS** | **UI reflects the refunded state correctly after refund + reload:** filter counts flip Paid 1→0 / Refunded 0→1, row badge → "Refunded", drawer badge "Refunded", **Net received ₦0.00** with accurate "₦7,000.00 paid · ₦7,000.00 refunded", and the **"Refund" button becomes `[disabled]`** (no `successful` payment left → `disabled={!refundable}`). No way to double-refund from the UI. `O-F5-sale-drawer-refunded.png` |
| O-F6 | **PASS (incidental O02 re-confirm)** | Reloading `/owner/payouts` kept the session (fix #5) — Finance survives reload like the dashboard. |

### BUG-NEW-O10 — Sale drawer shows the raw payment-mode enum "after" instead of a method label (P3, display)
**Where:** owner Finance → sale drawer → "Paid with" line (`sale-drawer.tsx:112` `METHOD_LABEL[sale.paymentMode] ?? sale.paymentMode`).
**What:** the drawer renders **"Paid with: after"** — the raw backend `paymentMode: "after"` (pay-after-ordering / pay-at-table) leaks because `METHOD_LABEL` only maps `card/transfer/ussd/cash`. Backend-confirmed `GET /staff/orders/<id>` → `paymentMode: "after"`.
**Impact:** low; an owner sees an un-labelled internal enum on a legitimate sale. **Fix:** add `after` (and any other real modes) to `METHOD_LABEL`, or map to a friendly label ("Paid at table" / "Pay later"); at minimum title-case/humanize the fallback instead of showing the raw token. **P3.**

### Finance observations (not bugs)
- **VAT (7.5%) line shows ₦0.00** on this ₦7,000 sale — backend-confirmed `taxTotal: 0`, `serviceCharge: 0` for this order (no tax rule configured for the biz). The UI faithfully renders the backend value; the "VAT at 7.5%" copy is a static label, not a computed rate. Not a finance-UI bug — flag to backend/product whether a tax rule should apply.
- **Honest stubs (correctly labelled, not bugs):** "Download receipt" (drawer) toasts "Receipt download isn't wired up yet"; billing-tab "Change" billing-contact → "Billing-contact editing isn't available yet"; invoice "↓ PDF" → "Receipt PDFs aren't available yet" (`billing-tab.tsx:87-104`, placeholder contact `accounts@peppersoupvilla.ng` line 196). All are deliberate, visible-affordance placeholders for backend fields that don't exist yet — documented, not misleading.
- After a full refund the "How guests paid" card reads "No payments in this window yet" — the mix appears to count net-active payments only. Cosmetic; flagging only.

---

## Observations
- OBS-O03 — onboarding "Add your restaurant's logo" shows Done on a brand-new biz (no logo). Verify whether the check is real or hardcoded.
- The dashboard's honest KPIs (Gross ₦0, Orders 0) coexisting with fabricated best-seller tiles (O01) is the sharpest trust issue for the from-zero pass.

## Priority fix list
_All P1/P2 resolved + re-verified live 2026-12-20. Only P3s remain._
1. **O06 (P3)** — add the backend branch-by-id route (or drop the FE by-id call). _(O11 fix makes `useBranch` read the list instead, so the raw "Not found." string no longer leaks — but the by-id route is still absent.)_
2. **O10 (P3)** — map/humanize the `paymentMode` "after" enum in the sale drawer. _(Coordinator reports fixed; low-risk.)_
3. **O01 — RESOLVED** (real metrics + honest "—"; fabricated Catfish/Adaeze gone; re-verified on Dashboard + Reports).
4. **O05 — RESOLVED** (`use-publish-dishes.ts` final `PATCH {live:true}`; re-verified live — wizard Publish → guest `SV-MENU-OK-0001` with the dish).
5. **O07/O08 — RESOLVED** (staff Change role / Disable / Enable / Remove persist; `{active}` flips status + blocks login `SV-AUTH-ERR-0101`).
6. **O02 — RESOLVED** (fix #5 react-query restore; re-verified reload-survives on owner/kitchen/waiter + 4× stability + Finance).
7. **O04 — RESOLVED** (table create; fixed + re-verified).
8. **O11 — RESOLVED** (`useBranch` reads the branches list; no more leaked "Not found." on Reports/Billing/Roles).

---

## Re-verification of shipped fixes (2026-12-20, against rebuilt :8091 + latest owner build)

The coordinator shipped FE + backend fixes mid-campaign. I rebuilt the :8091 backend binary (to enable the new `GET /owner/reports/prep-time`, `SV-RPT-OK-0009`, connect-only, DB state preserved) and restarted the owner dev server, then re-verified each against live :8091 with a real data chain (owner → live menu → table → guest order → kitchen-advance → pay → refund).

| Fix | Result | Evidence |
|-----|--------|----------|
| **O01 — fabricated metrics** | ✅ **VERIFIED FIXED** | Dashboard now shows **real** Avg prep time "**18 secs** · Across 1 order" (from the actual ticket I advanced via the new prep-time endpoint) and honest **"—" / "No sales in this period yet"** for best/lowest-seller + gross. The old fabricated **Catfish ₦311,939 / 18 mins / Adaeze** values are **gone**. Same on Reports Summary ("No items sold… Top sellers will appear here once there are paid orders"). `O01-fixed-real-metrics.png` |
| **O07 — staff role/disable/remove were stubs** | ✅ **VERIFIED FIXED** | Row-actions menu now has real menuitems. **Change role** Waiter→Manager → persists (`PATCH {roleId}`, backend role=Manager). **Disable access** → confirm → status=disabled, UI "Sign-in disabled". **Enable access** → status=active. **Remove** → destructive confirm dialog "Remove Test Waiter?" → DELETE → staff list empty. `O07-remove-confirm.png` |
| **O08 — `{status}` silent no-op** | ✅ **VERIFIED FIXED** | Disable now sends `{active:false}` (not `{status}`) → backend status flips to **disabled**, and the disabled member **cannot sign in** (`POST /auth/login` → **SV-AUTH-ERR-0101**, no token; their token 401s on staff endpoints). _(Note: my first disable-then-login read `SV-AUTH-OK-0003` — that was an OTP/timing confound from the same mutation window; the clean re-run blocks login. Same trap as the original pass; flagging for honesty.)_ |
| **O10 — paymentMode enum leak** | ✅ Fixed by coordinator (after→"Paid at table", before→"Paid upfront", title-cased fallback) — not re-shown this pass but confirmed in source. |

### New owner Settings coverage (TS1 couldn't reach these; my rig holds sessions through reload)
| Tab | Result | Notes |
|-----|--------|-------|
| **Billing** | **PASS** | Trial account renders honestly: Starter · Monthly · **Trial** badge, "Next bill on 3 Jan 2027", Next bill ₦0, **"No card on file · Required before changing plans"**, **"No invoices yet"** — no fabricated billing data. Honest stubs correctly labelled (billing-contact "Change", invoice PDF). `O-SET-billing.png` |
| **Roles & Permissions** | **PASS** | All 5 system roles with real descriptions + "Can't be changed" + accurate "No one yet" member counts. "Create a custom role" honestly plan-gated ("on the Pro plan and above" → Create role / Compare plans). No fabricated data. `O-SET-roles.png` |
| **Security** | **PASS** | Password change (`POST /owner/account/password`), 2FA/TOTP enrol+verify+disable (`/owner/account/2fa/totp*`), **Signed-in devices via real `useSessions()`** (the "Unknown device" rows are my own real login sessions, null deviceLabel → "Unknown device"; not fabricated) with real sign-out. Staff/register toggles persist to `/owner/business/settings` and the code **honestly documents** enforcement as a backend fast-follow. `O-SET-security.png` |

### BUG-NEW-O11 — O06's "branches/:id" 404 leaks a raw "Not found." string into the shell (P3, upgrade of O06)
O06 (FE calls `GET /owner/business/branches/:id`, a route the backend never registered → 404) was noted as "handled gracefully with a Main-branch fallback." On close inspection it is **not fully graceful**: `restaurant-switcher.tsx:26 useBranch(user?.homeBranchId)` surfaces a raw **"Not found."** string that renders at the bottom of several screens (Reports Summary, Billing, Roles). Low impact but visible. **Fix:** add the backend `GET /owner/business/branches/:id` route (same fix as O06), or have `useBranch` swallow the 404 so no "Not found." leaks. **P3.**

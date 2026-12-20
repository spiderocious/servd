# Owner — scratch findings (raw)

## Entry
- O-00 gated entry CONFIRMED: cold boot (no session) → hard redirect to AUTH_BASE_URL(/login) = localhost:5173 (not running) → ERR_CONNECTION_REFUSED. No in-app login/signup/onboarding in web/. Screenshot O-cold-boot-no-session.png. Severity: for the empty-DB from-zero journey this is a hard wall — a new owner cannot reach the app from within web/. BUT env-dependent (prod AUTH_BASE_URL would be the real accounts host). Frame as: P1 for this local/empty-DB config; P? pending whether sprint-011 accounts app is expected. Guard: apps/owner/src/app/guards.tsx:30.
- Got in via API-created owner (signup→otp→login, OTP 000000) + localStorage seed via agent-browser --init-script. Subject: QA2 From-Zero Kitchen (biz c049cad5), owner QA Owner Two. Session restore via /auth/me works → /owner/dashboard.

## BUG-NEW-O01 — Dashboard shows placeholder metrics as real on a 0-data business (P2)
**File:** `features/dashboard/api/dashboard-placeholders.ts` + `dashboard-screen.tsx:103,215-220,289-300`
On a brand-new biz (API: summary all-zeros, sales [], menu-groups []), the dashboard renders HARDCODED fake metrics as if real:
- Avg prep time "18 mins · 2 mins faster than yesterday" (DASHBOARD_PLACEHOLDER.avgPrep, line 218)
- Best selling item "Catfish peppersoup · ₦311,939.32 · 124 orders this week" (line 294)
- Lowest selling "Rabbit peppersoup · ₦39,999.32 · 6 orders this week" (line 299)
- Greeting fallback name "Adaeze" (line 103 — harmless; real user name present so not shown)
These are DELIBERATELY-marked placeholders for Figma fields the backend has no endpoint for yet (no prep aggregate, no per-item sales ranking). API confirmed honest: /owner/reports/summary → orders:0/gross ₦0 (SV-RPT-OK-0001); /sales → [] (SV-RPT-OK-0002); /menu-groups → [] (SV-MENU-OK-0002). So real KPIs (Gross ₦0, Orders 0) are correct; the best-seller + prep tiles are fabricated on EVERY account incl. a new one.
**Impact:** misleading — a brand-new owner sees specific fake revenue/rankings for items they never sold (and have no menu for). No data corruption. Documented as a known gap (FIGMA-PASS-2.md) but ships placeholder-as-real.
**Fix:** either hide these tiles when there's no data / show an empty state, or build the backend endpoints (prep aggregate + per-item ranking) and wire them. At minimum don't render fabricated naira+counts for a 0-order biz.
Screenshot: O-01-dashboard-empty-onboarding.png

## BUG-NEW-O02 — Owner app logs the user out on every page reload (P1, dev-reproducible; prod-risk)
**Files:** `packages/api/src/context/auth-context.tsx:49-63` (restore effect) + `packages/api/src/services/api-client.ts:118-127` (refresh dance) + `apps/owner/src/main.tsx:16` (StrictMode)
**Repro (100% in dev):** with a valid seeded session on /owner/dashboard, hard-reload → bounces to AUTH_BASE_URL (dead :5173) → ERR_CONNECTION_REFUSED. The session is LOST on reload.
**Exact ordered trace (HAR):**
1. GET /auth/me ×2 → 401 (boot: refresh token in localStorage, NO access token in memory yet — both StrictMode effect-invocations fire)
2. POST /auth/refresh → **200** (single-flight `refreshing ??=` dedup worked; rotates refresh token, persists new one)
3. GET /auth/me ×2 → **200** (retry after refresh — session restored, dashboard renders briefly)
4. ~250ms later a SECOND wave: GET /auth/me ×2 → **401**, POST /auth/refresh → **401** → `tokenStore.clear()` → logout → guard bounce.
**Mechanism:** React 18 StrictMode (main.tsx:16) mount→unmount→remount re-runs AuthProvider's restore `useEffect` a second time. The backend ROTATES the refresh token on every /auth/refresh (invalidates the prior). The single-flight promise (`refreshing`) only dedupes TRULY-OVERLAPPING 401s; the second wave starts after `refreshing` reset to null, so it fires a fresh /auth/refresh with a token the first wave already rotated → 401 → clear session.
**Severity:** P1. In dev it's 100% reproducible and blocks the normal reload/refresh workflow. In a prod build (no StrictMode) the double-invoke trigger goes away, but the underlying fragility remains for ANY two non-overlapping refreshes racing the rotating token (e.g. dashboard fires summary+sales+compare+menu-groups in parallel; if the access token is expired, each can 401 and — once `refreshing` clears between them — kick a second refresh with a stale rotated token → spurious logout). Recommend confirming on a prod build to settle the prod-severity, but the dev-blocker alone is P1.
**Fix options:** (a) guard the restore so it runs once per page load regardless of StrictMode (module-level `let restored=false` or a ref latch in AuthProvider); AND/OR (b) make the refresh single-flight resilient to rotation — keep the `refreshing` promise resolved-result cached for a short window so a near-simultaneous second 401 reuses the just-rotated access token instead of launching a new /auth/refresh; AND/OR (c) have the backend tolerate a brief refresh-token reuse grace window. (a)+(b) are FE-only.
**Evidence:** HAR sequence above (reproduced twice). This also means ALL my owner navigation via browser reload must re-seed the token each time — I drive without reloads where possible.

### OBS-O02-note — knock-on for QA: I re-seed a fresh token before each fresh page load; within a session (no reload) navigation via in-app links is fine.

## BUG-NEW-O04 — Cannot create the first table from the owner UI: branchId sent empty → 422 (P1)
**Files:** `apps/owner/src/features/tables/parts/new-table-drawer.tsx:31` (`branchId: ''` hardcoded) + `tables-screen.tsx:257` (renders `<NewTableDrawer areas={areas}/>` — passes areas but NO branch) + `api/use-tables.ts:59` (useCreateTable POSTs input as-is).
**API:** `POST /owner/tables` → HTTP **422** · code **SV-TBL-ERR-0001** · severity body-validation · `fields: { branchId: "invalid" }`.
**Repro:** owner → Tables & QR → New table → fill name "T1", seats 4 (form has NO branch selector) → Add table → 422, toast "Some fields need attention." Table is NOT created.
**Root cause:** the create drawer hardcodes `branchId: ''`. The form was simplified to (label, area, seats) and dropped the branch concept from the UI, but the backend REQUIRES a valid `branchId`. A brand-new business has exactly one auto-created branch ("Main", e.g. 0dbb0719-…) — the FE never resolves/defaults to it. Confirmed via curl: `{label,seats}` → 422 branchId:invalid; `{label,seats,branchId:<Main>}` → (would succeed). `GET /owner/business/branches` → SV-BIZ-OK-0003, one branch "Main".
**Impact:** "Add your tables" is onboarding step 3 and the only way to generate table QR codes. BROKEN for any single-branch business = EVERY new business. Hard blocker of the from-zero journey AND of E2E chain #1 (no table token → guest has no valid code). P1.
**Fix (FE-only):** resolve the active/default branch and pass it — e.g. tables-screen fetches `/owner/business/branches` (or reuse existing branch query) and passes `defaultBranchId` to NewTableDrawer; drawer uses it (and, if multi-branch, renders a branch selector). At minimum default `branchId` to the sole branch when there's one.
**Screenshot:** O-T2-table-created.png (shows the 422 "Some fields need attention").

## OBS-O03 — onboarding "Add your restaurant's logo" marked Done on a brand-new biz (verify)
Checklist says "1 of 4 done" with logo step = Done. A new biz has no logo. Verify whether this reflects a real check or is hardcoded.

## TODO
- O-D onboarding CTAs click-through (Create menu / Add tables / Add staff)
- O-M create first menu group/category/item (+ break-it)
- O-T create first table (+ QR)
- O-S invite first staff, plan (trial), roles, profile save, security
- O-F finance empty, O-R reports empty + bad range
- CC audit owner

## E2E CHAIN #1 (owner → guest) — VERIFIED ✓ (with one UX finding)
- Owner created menu "QA Dinner Menu" + item "Grilled Tilapia ₦4,500" via UI (3×201). Created table T1 via API (branchId; UI blocked by O04). QR token = t_KSLEa25drnpRPqv2 (GET /owner/tables/<id>/qr → SV-TBL-OK-0009, url http://localhost:5275/t/<token>).
- First guest GET /menu/<token> → SV-MENU-ERR-0004 "No menu is available" because the menu group was `live:false` (draft).
- Flipped live via PATCH /owner/menu-groups/<id> {live:true} → SV-MENU-OK-0004.
- Guest GET /menu/<token> → SV-MENU-OK-0001: business "QA2 From-Zero Kitchen", cat "Grills", item "Grilled Tilapia" price {amount:450000,NGN} = ₦4,500.00. NO contract drift — item/price/business all exact.
- UI VERIFIED: guest app at http://localhost:5273/t_KSLEa25drnpRPqv2 renders "QA2 From-Zero Kitchen / Popular / Grills / Grilled Tilapia / ₦4,500.00". Screenshot E2E-01-guest-sees-owner-menu.png.

## BUG-NEW-O05 — "Publish to <menu>" produces a DRAFT (live:false); guests can't see it until separately made live (P2)
**Where:** owner manual menu builder "Publish to QA Dinner Menu" button (menu/add/manual). After clicking Publish, the created menu group is `live:false` (confirmed GET /owner/menu-groups → live:false; menu detail header showed "Not live"). A guest scanning the table then gets SV-MENU-ERR-0004 "No menu is available."
**Why it's a finding:** the button says "Publish" (implies going live) but the result is a draft. For the from-zero journey, an owner completes "Create your first menu" and reasonably expects guests can now order — but they can't until the menu is flipped live elsewhere. Either the button should make it live (rename to "Save"/"Save draft" if not), or the onboarding should guide the owner to publish/activate. Backend behavior (hide draft from guests) is correct; this is an owner-UX/labeling mismatch.
**Severity:** P2 — misleading, breaks the implicit onboarding→guest-ordering expectation; no data loss. Needs product/label decision + possibly a "make live" affordance in the flow.

## BUG-NEW-O06 — Owner shell calls GET /owner/business/branches/:id which the backend never implemented → 404 on every page load (P3, contract drift)
**Where:** `apps/owner/src/app/shell/api/use-business.ts:19-27` `useBranch(branchId)` → `EP.OWNER_BUSINESS_BRANCH(id)` = `GET /owner/business/branches/:id`. Called from `restaurant-switcher.tsx:26` `useBranch(user?.homeBranchId)`.
**API (verified live, clean token):**
- `GET /owner/business/branches` (list) → **200 SV-BIZ-OK-0003**, returns the one branch `{id:0dbb0719…, name:"Main", isDefault:true, status:active}`.
- `GET /owner/business/branches/0dbb0719…` (SAME id, by-id) → **404 SV-REQ-ERR-0404** "Not found."
**Root cause = missing backend route (NOT a bad id).** `backend/internal/modules/business/business.routes.go:77-84` registers `GET /branches` (list), `POST /branches`, `PATCH /branches/:branchId`, `GET /branches/:branchId/areas`, `GET /branches/:branchId/devices` — but there is **NO `GET /branches/:branchId`** (single-branch read). So Gin has no matching route → generic req-level 404. The branch plainly exists (it's in the list, and `/staff/branches/<id>/orders` accepts it → 200).
**Handled gracefully:** `restaurant-switcher.tsx:29` `const branchLine = branch ? [branch.name, branch.state]... : 'Main branch'` — on 404 (`branch` undefined) it falls back to the literal "Main branch". No crash, no visible error. The switcher just always shows "Main branch" instead of the real branch name (here it happens to match).
**Impact:** low user impact, but a broken FE↔backend contract that fires a 404 on EVERY owner page load (×3 per load w/ StrictMode). Noisy, and the switcher's secondary line is effectively dead.
**Fix (backend):** add `GET /branches/:branchId` to `business.routes.go` (a `getBranch` controller returning the BranchView the FE's `useBranch` expects). Alternatively (FE) drop `useBranch` and derive the branch from the already-200 `GET /branches` list. Backend route is the cleaner fix since the FE EP + hook already assume it exists.
**Discovered:** incidentally, in the O02 re-test full trace (the dashboard load shows `/owner/business/branches/0dbb0719… 404` ×3 between the successful profile/staff/reports calls).

---

## O04 UPDATE (2026-12-20 ~12:00) — FIXED, re-verified in UI ✓
Coordinator shipped the O04 fix (create form now resolves the default/sole branch and sends a real branchId). Re-tested in the browser: owner → Tables & QR → New table → "UI Table 7" → Add table → `POST /owner/tables` **201**, toast "UI Table 7 added", row appears. API confirms both tables now carry the real branchId `0dbb0719…` (not ''). From-zero owner can now make their first table entirely in the UI — E2E chain #1 is UI-unblocked. O04 → RESOLVED (keep the finding in the report with a "fixed + verified" note).

## O02 UPDATE — re-tested TWICE after fixes; STILL REPRODUCES (P1 stays open). See _scratch-kitchen-waiter-findings.md "O02 RE-TEST #1" and "#2" for the full traces. Short version: fix#1 (restoredRef useRef latch) didn't survive StrictMode remount; fix#2 (module-scoped restorePromise singleton) fixed the RESTORE double-fire (dashboard now fully loads + all queries 200) but a 3rd /auth/me still fires ~235ms later (likely from a StrictMode-undeduped SSE /stream effect — there are 2× /stream connections) → refresh with consumed token → 401 → logout. Durable fix = move owner/staff to the admin auth model (httpOnly refresh cookie, no client rotation; admin is verified O02-immune).

---

## E2E CHAIN #4 (staff lifecycle) — invite→login→scope VERIFIED ✓; deactivate has a UI GAP + a backend PATCH no-op
Driven via API (owner UI multi-step flows kept dying to O02 mid-flow — itself an O02 impact data point; coordinator OK'd API for setup/verification when the browser flow is O02-blocked).
- **Invite:** owner `POST /owner/staff {name,email,roleId:Waiter}` → **SV-AUTH-OK-0009** "Staff member saved." New staff: status active, roleName Waiter, perms [take-orders, table-calls, mark-served, collect-payments, print-bills, sold-out], **homeBranchId POPULATED** (0dbb0719 Main) — note: the old "GAP-12 staff homeBranchId null showstopper" is NOT present here, it's correctly set.
- **Staff login:** `/auth/otp`→`/auth/login` (OTP 000000) → **SV-AUTH-OK-0003** "QA Waiter One", token **aud=staff** (correct realm), perms = exactly the Waiter set.
- **Scope enforcement (correct):** staff token → waiter action `GET /staff/branches/<id>/calls` **200 SV-CALL-OK-0003**; owner action `GET /owner/staff` **403 SV-AUTHZ-ERR-0001** "You don't have permission"; admin realm **401 SV-AUTH-ERR-0001**. Perfectly scoped.
- **Deactivate/remove:** `DELETE /owner/staff/<id>` → **200 SV-AUTH-OK-0013** "Staff member removed." → staff list count=0.
- **Access after removal:** fresh login → **SV-AUTH-ERR-0107 "We couldn't find that account"** (removal blocks new logins ✓). Old token still works (SV-CALL-OK-0003 200) — EXPECTED per backend "JWT, no revoke v1" (valid till 15-min expiry). Flag for go-live: a removed staff keeps access up to 15 min.

### BUG-NEW-O07 — Owner UI staff disable/remove/role-change are stubs (toast only, no backend call); backend DOES support removal (P2 gap)
**File:** `apps/owner/src/features/settings/tabs/staff-tab.tsx:89` — explicit comment: *"Role change / disable / remove aren't on the backend yet (only invite) — actions toast, flagged."* But the backend DOES support it: `DELETE /owner/staff/<id>` → SV-AUTH-OK-0013 works (verified). So the owner can invite staff in the UI but CANNOT deactivate/remove/re-role them from the UI — the buttons only toast. Stale assumption ("not on the backend yet") — it now is. **Impact:** an owner cannot revoke a staff member's access through the product; has to… there's no UI path. For the staff-lifecycle journey this breaks the "deactivate" half. P2. **Fix:** wire the staff-tab disable/remove to `DELETE /owner/staff/<id>` (and role-change to PATCH) and drop the "not on the backend yet" stub.

### OBS-O08 — `PATCH /owner/staff/<id> {status:"inactive"}` returns 200 "Staff member updated" but does NOT change status (stays active) (P3)
A silent no-op success on an unsupported field — PATCH accepts the body, returns SV-AUTH-OK-0012, but the staff remains `active` (authoritative list confirmed). The real removal path is DELETE. Low priority (the UI doesn't call PATCH-status today), but if anything wires "deactivate" to PATCH-status it'll falsely report success. Backend should either honor `status` on PATCH or reject it, not silently succeed.

---

## E2E CHAIN #5 (money / subscription) — VERIFIED ✓ (mock providers)
**Payment capture chain (guest order → pay → mock webhook → owner finance):**
- Guest placed order (lines/qty shape) → **SV-ORD-OK-0001**, ref SV-AN4RNH, total ₦4,500 {amount:450000,NGN}, paymentState unpaid.
- Guest pay `POST /orders/<token>/pay {ref}` → **SV-PAY-OK-0001**, payRef SV-PAY-2GB7CJNU, **hostedUrl https://mock.pay/<ref>** (mock provider), status pending, ₦4,500.
- Capture via mock webhook (what the mock-checkout screen posts): `POST /webhooks/mock {kind:"charge.success", reference:<payRef>, amountMinor:450000, currency:"NGN"}` → **200 {ok:true}**.
- **Owner Finance UI (browser-verified):** Gross sales **₦9,000** (= 2×₦4,500), Number of orders **2**, "Gross sales this week · Today: ₦4.5k" chart. The captured payment flowed into reports+finance. Screenshot O-F1-finance.png.
- NOTE: the Finance screen ALSO renders the O01 fabricated metrics (Avg prep "18 mins", Best selling "Catfish peppersoup ₦311,939") — so O01 spans BOTH dashboard and finance surfaces (widen O01's scope in the owner report).

**Subscription chain:**
- `GET /owner/billing` → **SV-SUB-OK-0002**: Starter plan (monthly ₦5,000 / quarterly ₦13,500 / annual ₦50,000 minor-units), limits (5 cat/50 items/3 staff/1 kitchen/0 custom roles), features (ai_snap/csv/splits=false on Starter), **status trialing, trialEnds 2027-01-03 (14-day trial ✓), hasCard false**, + subscriptionId/cycle/provider/currentPeriodEnd/pausedUntil/cancelAtPeriodEnd/failedCharges/billingEmail. Fully wired.
- Invoices `GET /owner/billing/invoices` → SV-SUB-OK-0007, 0 (correct — trial, no charges).
- OBS-O09 (P3): `GET /billing/plans` (public plan list) → 404 SV-REQ-ERR-0404 — either wired at a different path or missing; low priority (the plan is embedded in /owner/billing anyway).
- Money wire shape consistent everywhere: {amount:<minor int>, currency, currencyCode}. No float drift. Mock provider path (hostedUrl + webhook capture) is the local-provider-limited extent — real-provider capture (Payshiga/Paystack webhooks) is out of scope for local.

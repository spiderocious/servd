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

**Findings:** **1×P1** (O02, reload-logout — still open after two fix attempts), **2×P2** (O01 placeholder metrics shown as real; O05 "Publish" makes a draft), **1×P3** (O06 missing branch-by-id route), **1 RESOLVED** (O04 can't-create-table — fix shipped + re-verified in UI). Plus O00 (gated entry = env-dependent).

**Headline:** the owner app's build quality is high and its core creation flows work (menu create, now table create). But it has the **shared auth P1 (O02)** that logs the owner out on every reload and bounces to a dead host, and two **trust/clarity** issues specific to the from-zero journey: the dashboard renders **fabricated** best-seller/prep metrics on a 0-order business (O01), and the menu "Publish" button actually produces a **draft** that guests can't see (O05). O04 — the hard blocker that a new owner couldn't create their first table — has been fixed and I re-verified it live.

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
| O-M5 | **FAIL→O05 (P2)** | "Publish to QA Dinner Menu" produces a **draft** (`live:false`) — guests get `SV-MENU-ERR-0004` until it's separately made live. See O05 below. |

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

### BUG-NEW-O02 — Owner logs out on every reload (P1) — STILL OPEN after two fix attempts
**Files:** `packages/api/src/context/auth-context.tsx` (shared restore) + `api-client.ts` (refresh) + StrictMode. **Shared by owner + kitchen + waiter** (admin exempt).
**Repro (100% in dev):** authed on `/owner/dashboard` → hard reload → bounce to dead localhost:5173 → `ERR_CONNECTION_REFUSED`. Session lost.
**Fix history / current trace (post module-scoped fix, fresh server):**
```
GET /auth/me 401 → POST /auth/refresh 200 → GET /auth/me 200   ← restore SUCCEEDS
GET /owner/business/profile 200, /owner/staff 200, /owner/reports/summary 200, /staff/.../orders 200   ← dashboard FULLY LOADS
GET /stream 200 ×2   ← TWO SSE connections (StrictMode double-mount, NOT deduped)
GET /auth/me 401 → POST /auth/refresh 401   ← ~235ms later: 3rd /auth/me, refresh with consumed token → LOGOUT
```
- Fix #1 (`restoredRef` useRef latch) didn't survive StrictMode's unmount→remount (fresh ref each remount).
- Fix #2 (module-scoped `restorePromise` singleton) **fixed the restore double-fire** — the dashboard now fully loads with all queries 200 — but a **3rd `/auth/me`** still fires ~235ms later (strong suspect: the StrictMode-undeduped SSE `/stream` effect, which double-connects) → refresh with the already-rotated token → 401 → logout.
**Severity:** P1 — 100% reproducible in dev, blocks the reload workflow across 3 apps, and the underlying "refresh-with-consumed-token → hard logout" can bite in prod on any genuine double-refresh (two tabs, retry storm).
**Durable fix:** move owner/staff auth to the **admin model** (in-memory access token + httpOnly refresh cookie, no client-side rotation to race) — admin uses exactly this and is verified O02-immune (admin report A-R1). Short term: dedupe the SSE/stream effect and route every `/auth/me`-triggered refresh through the single-flight+cache. `O-13`, `O-14`.

### BUG-NEW-O04 — Cannot create the first table from the UI (P1) — **RESOLVED + re-verified**
**Was:** `new-table-drawer.tsx:31` hardcoded `branchId: ''` → `POST /owner/tables` 422 `SV-TBL-ERR-0001` (branchId invalid). The form had no branch selector and never resolved the sole auto-created "Main" branch, so a new owner could not create their first table → no QR → broke the from-zero journey and E2E #1 from the UI.
**Now:** fix shipped (create form resolves the default/sole branch, sends a real branchId). Re-verified in the browser: New table → "UI Table 7" → Add → **201** + toast; API confirms real branchId `0dbb0719…`. **RESOLVED.** `O-11`, `O-12`.

### BUG-NEW-O05 — "Publish" produces a draft (live:false); guests can't see it until separately made live (P2)
**Where:** owner manual menu builder "Publish to QA Dinner Menu". After Publish, the menu group is `live:false` (confirmed `GET /owner/menu-groups` → `live:false`; detail header "Not live"). A guest scanning the table then gets `SV-MENU-ERR-0004` "No menu is available." (I had to `PATCH /owner/menu-groups/<id> {live:true}` to make E2E #1 work.)
**Why a finding:** the button says "Publish" (implies live) but yields a draft. A from-zero owner finishes "Create your first menu" and reasonably expects guests can order — but they can't until it's flipped live elsewhere. Backend hiding drafts from guests is **correct**; this is an owner-UX/label mismatch.
**Fix:** make "Publish" actually set live (and/or add a clear "make live" affordance + rename a true-draft action to "Save draft"); or have onboarding guide the owner to activate. `O-M2`. **P2.**

### BUG-NEW-O06 — Owner shell calls `GET /owner/business/branches/:id`, a route the backend never implemented → 404 every load (P3, contract drift)
**FE:** `app/shell/api/use-business.ts:19` `useBranch()` → `GET /owner/business/branches/:id`, from `restaurant-switcher.tsx:26`.
**API:** list `GET /owner/business/branches` → 200 (returns branch `0dbb0719… "Main"`); by-id `GET /owner/business/branches/0dbb0719…` → **404 `SV-REQ-ERR-0404`**.
**Root cause:** `backend/.../business.routes.go:77-84` has `GET /branches`, `POST /branches`, `PATCH /branches/:branchId`, `GET /branches/:branchId/areas`, `GET /branches/:branchId/devices` — but **no `GET /branches/:branchId`**. No Gin match → generic 404. (Branch exists — it's in the list and orders accept it.)
**Handled gracefully:** `restaurant-switcher.tsx:29` falls back to literal "Main branch" on 404 — no crash/visible error.
**Impact:** low, but a broken contract firing a 404 ×3 per owner load; switcher secondary line is dead.
**Fix:** backend add `GET /branches/:branchId`; or FE derive the branch from the already-200 list. **P3.**

---

## Observations
- OBS-O03 — onboarding "Add your restaurant's logo" shows Done on a brand-new biz (no logo). Verify whether the check is real or hardcoded.
- The dashboard's honest KPIs (Gross ₦0, Orders 0) coexisting with fabricated best-seller tiles (O01) is the sharpest trust issue for the from-zero pass.

## Priority fix list
1. **O02 (P1)** — reload-logout; still open. Durable fix = admin auth model. Blocks reliable dev/QA across 3 apps; dead-host landing is a separate local-dev gap.
2. **O01 (P2)** — stop rendering fabricated metrics on a 0-data business.
3. **O05 (P2)** — make "Publish" actually publish (or clarify draft vs live).
4. **O06 (P3)** — add the backend branch-by-id route (or drop the FE by-id call).
5. **O04 — RESOLVED** (kept here as fixed + re-verified).

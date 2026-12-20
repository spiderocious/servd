# Test Plan — Owner app (`apps/owner`)

**Prepared:** 2026-12-20
**Pass:** QA ts2 (`tech support 2 [739fa2]`) — empty-DB / from-zero
**Under test:** `apps/owner/src/**` — the restaurant owner console (144 files, 11 feature areas)
**App URL:** http://localhost:5274  ·  **API:** http://localhost:8091 (real, DB `servd_qa2`, **0 businesses** → I create exactly one brand-new owner/business via the API as the test subject)
**Run cmd:** `cd web && VITE_USE_MOCK=false VITE_API_BASE_URL=http://localhost:8091 npx nx dev owner --port 5274`
**Screenshots →** `web/qa-ts2/screenshots/owner/`

## Auth model + how I get in (important)
The owner app has **no in-app login/signup/onboarding UI**. `apps/owner/src/app/guards.tsx` (`RequireAuth`) hard-redirects an unauthenticated user cross-app to `${AUTH_BASE_URL}/login?target=owner&redirect_uri=…` (the accounts app, "sprint 011", not in this repo; `AUTH_BASE_URL` defaults to `http://localhost:5173`).

**Gated-entry finding (O-00):** cold boot with no session → bounces to `localhost:5173` → `ERR_CONNECTION_REFUSED` (that host isn't running). Captured as a finding.

**To test the real screens** I create a genuine from-zero owner via the backend (the empty-DB spine, performed through the API since no signup UI exists in web/):
1. `POST /auth/signup {email, businessName, ownerName, code:"000000"}` → `SV-AUTH-OK-0001` "Your account is ready" (two-step: first call sends OTP `SV-AUTH-OK-0011`; second with `code`+`ownerName` completes). OTP is `000000` in dev; it's single-use.
2. `POST /auth/otp {address}` → `POST /auth/login {email, code:"000000"}` → `SV-AUTH-OK-0003` with `{tokens:{accessToken,refreshToken}, user}`.
3. Seed `localStorage['servd.refreshToken']` via an agent-browser `--init-script` BEFORE first nav, open `:5274` → `AuthProvider` restores via `/auth/me` → lands on `/owner/dashboard`.

**Subject:** business `QA2 From-Zero Kitchen` (biz `c049cad5-…`), owner `QA Owner Two` (`d4cb9f01-…`), aud `owner`, all 14 perms. 0 menu/tables/orders/staff — a true blank tenant.

## Feature areas (from source)
`dashboard` · `menu-list` / `menu-group` / `menu-add` / `menu-add-manual` / `menu-ai-snap` · `orders` · `tables` · `finance` · `reports` · `settings` (profile/plan/roles/invite/security/branches/taxes/preferences/account).

## Pre-flight
1. `curl :8091/healthz` ok. 2. Create subject owner via API (above). 3. Confirm empty: `GET /owner/menu-groups`→`[]`, `/owner/reports/summary`→zeros, `/owner/reports/sales`→`[]`. 4. Seed token, open owner, confirm `/owner/dashboard`.

## Screens / tests

### O-00 — Gated entry (no session)
| ID | Test | Expected | Verify |
|----|------|----------|--------|
| O-00a | Cold boot, no session | spinner then deterministic redirect; NOT a blank logged-in shell | observe URL + body |
| O-00b | Redirect target | builds `${AUTH_BASE_URL}/login?target=owner&redirect_uri=<origin>/auth/callback` | read guard; observe nav |
| O-00c | Dead auth host | localhost:5173 not running → ERR_CONNECTION_REFUSED (env-dependent) | screenshot |

### O-D — Dashboard (`/owner/dashboard`) — empty-DB first run
**File:** `features/dashboard/dashboard-screen.tsx`
| ID | Test | Expected | Verify |
|----|------|----------|--------|
| O-D1 | Renders with session | shell nav + "Welcome back, QA" + onboarding checklist | eval innerText; screenshot |
| O-D2 | Real KPIs are zero | Gross ₦0, Orders 0 (from `/owner/reports/summary`→zeros) | eval; cross-check API |
| O-D3 | Onboarding checklist | "Finish setting up… 1 of 4 done": logo / create menu / add tables / invite team, each a CTA | eval; click-throughs below |
| O-D4 | **Placeholder-as-real** | **bug-to-verify:** avg prep "18 mins", Best seller "Catfish ₦311,939.32·124", Lowest "Rabbit…" shown on a 0-order biz (hardcoded in `dashboard-placeholders.ts`) | eval vs API (API has no such data) |
| O-D5 | Sales chart empty | chart handles `sales:[]` without crash/garbage | screenshot |
| O-D6 | Date-range picker | changing range refetches (HAR) | change, HAR |
| O-D7 | Session refresh | `/auth/me` 401→refresh→200 cycle stable, no logout flicker | watch HAR/console |

### O-M — Menu (create-your-first-menu spine)
`menu-list` (empty state) → `menu-add` / `menu-add-manual` (create group/category/item) → `menu-ai-snap`.
| ID | Test | Expected | Verify |
|----|------|----------|--------|
| O-M1 | Menu list empty state | a real empty state (not a crash / not fake items) | nav `/owner/menus`; eval; screenshot |
| O-M2 | Create first menu group | POST `/owner/menu-groups` → appears in list (persists on reload) | drive form; HAR; reload |
| O-M3 | Add category + item | POST categories/items; prices in minor units (money shape) | drive; HAR; verify ₦ |
| O-M4 | Break-it: item name long/emoji/non-Latin; price 0 / negative / huge | validation or safe accept; no 500 | adversarial inputs; capture `SV-*` |
| O-M5 | AI-Snap screen on empty biz | plan-gated (ai_snap feature) → shows upsell/gate, not crash | nav; eval |

### O-T — Tables & QR (add-your-tables spine)
| ID | Test | Expected | Verify |
|----|------|----------|--------|
| O-T1 | Tables empty state | empty state + "add table" CTA | nav `/owner/tables`; screenshot |
| O-T2 | Create first table | POST table; QR/short-link issued (`GUEST_BASE_URL/t/<token>`) | drive; HAR; verify token |
| O-T3 | Break-it table label | long/emoji/dup label handling | adversarial |

### O-F / O-R — Finance & Reports (empty)
| ID | Test | Expected | Verify |
|----|------|----------|--------|
| O-F1 | Finance empty | ₦0 balances, no payouts, empty state (reads ledger) | nav `/owner/finance`; eval |
| O-R1 | Reports empty | zeroed report; inverted-range guard (`SV-RPT-ERR-0001`) | nav; try bad range |

### O-S — Settings (profile / plan / roles / invite / security / branches / taxes)
| ID | Test | Expected | Verify |
|----|------|----------|--------|
| O-S1 | Profile loads + save (logo, name) | PATCH `/owner/business/profile`; persists | drive; reload |
| O-S2 | Plan screen | shows current plan (14-day Starter trial from signup hook) | nav; eval |
| O-S3 | Roles/permissions | 14-perm matrix; owner role immutable | nav; eval |
| O-S4 | Invite staff (first teammate) | POST `/owner/staff`; roster updates; owner-role guard | drive; HAR |
| O-S5 | Security: password / 2FA / sessions | enrol/verify flows don't crash on new account | nav; drive |

## Cross-cutting (Mode 2, scoped to `apps/owner/src/features`)
Tailwind-in-screens · raw hex · direct icon imports · `document.querySelector` · inline `/api` paths · `any`/`console.log` · mutations w/o `onError` · cross-app imports · placeholder/mock constants leaking into real mode.

## Execution order
O-00 (done first, logged) → seed session → O-D → O-M (create menu) → O-T (create tables) → O-S4 (invite staff) → O-F/O-R → O-S rest → CC audit.

## Legend
PASS/FAIL/SKIP/BLOCKED · bug severity P0–P3 · every API-driven FAIL carries its `SV-*` code.

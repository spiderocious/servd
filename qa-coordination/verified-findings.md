# QA campaign — coordinator-verified findings (reconciliation ledger)

Maintained by principal ui engr [9bb2da]. Two independent passes: **TS1 [eebbc5]** (API :8090, seeded servd_dev) and **TS2 [739fa2]** (API :8091, fresh servd_qa2). Policy: **report-only, no fixes mid-run.** I independently verify each reported bug (read code + probe live API) before it enters this ledger. Fixes happen AFTER both passes finish, on Feranmi's go-ahead.

Severity: P0/P1 = blocker/critical · P2 = real bug, degraded UX · P3 = nit/debt.

---

## CONFIRMED

### G01 (P2) — bad guest code shows "connection error" + infinite retry loop instead of "Table not found"
- **Source:** TS2, guest pass. **Coordinator-verified: CONFIRMED (code + live API, both :8090/:8091).**
- **Live API fact:** `GET /api/v1/menu/<bad-code>` → **HTTP 403, code `SV-MENU-ERR-0005`, severity `forbidden`**, msg "This table's menu link isn't active." Reproduced for `BADCODE123`, confirmed intentional in backend `internal/modules/menu/menu.service.go:75` + `menu.codes.go:45` (`CodeBadToken` = SevForbidden; returned for BOTH empty token AND token resolving ok=false — deliberate anti-enumeration: a bad vs inactive-real token must be indistinguishable, so never 404).
- **FE gap (MY code, from the guest bug-fix phase):** `apps/guest/src/data/use-cart.ts:102` — `const notFound = err instanceof ApiError && (err.isNotFound() || err.status === 404)`. Only 404/not-found maps to the "Table not found / re-enter" UI. A 403/forbidden falls through to the `network` arm ("Couldn't load the menu / Check your connection / [Try again]") whose retry re-fires → 403 → loops. The correct not-found UI exists but is only reachable via a real 404 (never produced for bad tokens).
- **Why I missed it:** my local verification used an always-404 test server + a forced-404; I never hit the real backend's 403 anti-enum path. Green gates + mock mode can't catch this (mock returns the fixture for any code).
- **On the empty-DB pass specifically:** no code is valid on servd_qa2, so this is the FIRST wall every from-zero guest hits.
- **Fix (FE only; backend 403 is correct, do NOT change):** map forbidden/bad-token to not-found at use-cart.ts:102, e.g. `|| err.code === 'SV-MENU-ERR-0005' || err.isForbidden()`. One line. HELD pending Feranmi's go-ahead.

### CC-08 (P2, debt) — guest data hooks use raw useEffect+apiClient polling, not react-query
- **Source:** TS2, guest pass. Coordinator note: plausibly a faithful port of the old poll-based guest; rules.md §7 says react-query only. It's the mechanism behind G01's manual catch-mapping and a StrictMode double-fetch (TS2 OBS-G02). NOT yet independently deep-verified — flagged for the reconciliation review. Treat as debt, not a blocker.

---

## P3 / nits (TS2 guest) — batched, verify at reconciliation
- Appearance button always shows Sun icon (ignores current theme).
- Redundant theme controls on guest (the one-tap toggle + the Appearance modal — known; added intentionally, but worth a UX look).
- `document.getElementById` for category scroll (raw DOM in a screen — persona Mode-2 flag).
- `#0b0b0b` hex literal in dev-only mock-checkout (token violation, but dev-only path).
- OBS: guest storefront defaults to dark theme — product decision, not a bug.

## Good (recorded, no action)
- Camera-denial handled gracefully; money math exact (4×₦7,000 = ₦28,000.00, no float drift); all break-it inputs (500-char/emoji/non-Latin/`../` traversal/whitespace) → zero crashes; public /ref/call-reasons works on empty DB. 26 PASS / 1 FAIL / 1 SKIP, all calls confirmed hitting :8091 via HAR.

## TS2 artifacts (guest)
- web/qa-ts2/guest-test-plan.md · web/qa-ts2/guest-execution-report.md · web/qa-ts2/screenshots/guest/ (13 shots)

---

## P1 — CONFIRMED (coordinator-verified against live API + code)

### O02 (P1) — session lost on EVERY reload → bounce to dead auth host (affects owner + kitchen + waiter, not just owner)
- **Source:** TS2, owner pass (flagged immediately). **Coordinator-verified: CONFIRMED.** Read the code AND reproduced the core mechanism live on :8091.
- **Live repro (my curl, :8091):** signup owner (OTP 000000) → `POST /auth/refresh` #1 → **200 `SV-AUTH-OK-0004`, rotates+invalidates the old refresh token** → `POST /auth/refresh` #2 with the SAME (now-consumed) token → **401 `SV-AUTH-ERR-0104` "Your session has expired."** So the backend's rotate-on-every-refresh + old-token-invalidation is real and is the linchpin.
- **FE mechanism (shared `packages/api/src/context/auth-context.tsx:46-64`):** the restore `useEffect` has NO ref-latch → StrictMode (`main.tsx`) runs it twice. Boot: both `/auth/me` → 401 → single-flight refresh (`api-client.ts:119 refreshing ??=`) rotates token, dashboard restores & renders briefly. ~250ms later a SECOND non-overlapping wave of 401s starts AFTER `refreshing` reset → a fresh `/auth/refresh` with the already-rotated token → 401 → `tokenStore.clear()` → logout → guard bounces to `AUTH_BASE_URL` (localhost:5173, not running) → ERR_CONNECTION_REFUSED.
- **SCOPE IS BROADER THAN OWNER:** this is the SHARED @servd/api AuthProvider, used by owner, kitchen, waiter (admin has its own no-refresh realm, exempt). So the reload-logout affects 3 apps. (TS1 on seeded :8090 will likely hit it too once it tests an authed app — pre-flagging.)
- **Prod caveat (TS2, agreed):** no StrictMode removes the double-INVOKE trigger, but the same fragility bites ANY two non-overlapping refreshes racing the rotating token (e.g. dashboard fires summary+sales+compare+menu-groups in parallel; expired access → several 401s → 2nd refresh with stale token → spurious logout). Needs a prod-build confirm; dev-blocker alone is P1.
- **Fix (FE-only, two options, ideally both):** (a) latch the restore effect to run once per load regardless of StrictMode (ref guard); (b) briefly cache the single-flight refresh RESULT so a near-simultaneous 2nd 401 reuses the just-rotated tokens instead of launching a new /auth/refresh with a consumed token. Backend rotation is correct — do NOT change it. HELD pending Feranmi's go-ahead.

### O01 (P2) — owner dashboard shows FABRICATED metrics as real on a 0-order business
- **Source:** TS2. Not yet re-verified by me (owner pass in progress); TS2 cites `apps/owner/src/features/dashboard/api/dashboard-placeholders.ts` — hardcoded "Avg prep 18 mins / Best selling Catfish peppersoup ₦311,939.32 · 124 orders / Lowest Rabbit peppersoup" rendered as real on an empty tenant. Real KPIs (Gross ₦0, Orders 0) are honest; the seller/prep tiles are placeholder-as-real on every account (Figma fields with no backend endpoint). Flag for reconciliation; likely a known gap but ships misleading data. Will verify when I read the owner report.

### O-00 (gated entry, env-dependent) — cold owner boot with no session → hard-redirect to AUTH_BASE_URL (localhost:5173) → ERR_CONNECTION_REFUSED
- From-zero owner has NO way into web/ (no in-app login; accounts app not in this repo). Severity caveated: prod points AUTH_BASE_URL at the real accounts host. Documented as a from-zero gap, not a code defect per se.

### Good (owner, recorded) — "create your first menu" WORKS end-to-end
- Filled menu+item, Publish → POST /owner/menu-groups → .../categories → .../items all 201, toast "Dish added," detail shows "Grilled Tilapia / Grills / ₦4,500.00 / Available." Client validation blocks no-price/no-name. Solid.

### O04 (P1) — owner UI cannot create a table on a single-branch business (every new business) → branchId sent empty → 422
- **Source:** TS2, owner pass (flagged immediately). **Coordinator-verified: CONFIRMED (code + full live repro on :8091).**
- **Code:** `apps/owner/src/features/tables/parts/new-table-drawer.tsx:31` hardcodes `branchId: ''`. The create form was simplified to (label, area, seats) and dropped the branch concept, but the backend requires a valid branchId. tables-screen.tsx:257 renders `<NewTableDrawer areas={areas}/>` (no branch); useCreateTable POSTs verbatim.
- **Live repro (my curl):** new business auto-creates exactly ONE branch ("Main", SV-BIZ-OK-0003). `POST /owner/tables {branchId:""}` → **422 SV-TBL-ERR-0001, severity body-validation, fields:{branchId:"invalid"}**. Same POST with the real branchId → **201 SV-TBL-OK-0001, table created.** So the fix path is proven.
- **Impact:** onboarding step 3 ("Add your tables") + the ONLY path to table QR codes — BROKEN for every single-branch (= every new) business. Also hard-blocks E2E chain #1 at the UI (no table token → guest has no valid code). TS2 will create the table via API to still verify the owner→guest chain, reporting both.
- **Fix (FE-only):** resolve the active/default branch (GET /owner/business/branches; default to the sole branch; render a selector only if multi-branch) and pass it into the drawer instead of ''. Backend is correct. HELD pending Feranmi's go-ahead.

---

## Running P1 tally (held, not fixed): O02 (reload logout, 3 apps), O04 (can't create table). P2: G01 (guest bad-code loop), O01 (fake dashboard metrics), CC-08 (guest no react-query).

---

## FIXED MID-RUN (per Feranmi's directive: fix blockers immediately, don't hold)

### O02 (P1) — FIXED ✅ — reload logout across owner/kitchen/waiter
- **Fix shipped (FE, shared @servd/api):**
  - `packages/api/src/services/api-client.ts`: single-flight `doRefresh` now also caches its RESULT for 3s (`lastRefresh`), so a second non-overlapping 401 wave reuses the just-rotated tokens instead of firing a new /auth/refresh with the consumed token. Transport failures are NOT cached (transient blips can still retry).
  - `packages/api/src/context/auth-context.tsx`: session-restore effect guarded by `restoredRef` → runs exactly once per load (StrictMode no longer double-invokes it).
- Backend rotation unchanged (it's correct). Gate green (typecheck+lint+build core/api/ui/owner/kitchen/waiter). Browser reload-verify pending (blocked briefly on infra; see below).

### O04 (P1) — FIXED ✅ — owner can't create a table (empty branchId)
- **Fix shipped (FE, owner):** added `useBranches()` + `OwnerBranch` type; `tables-screen.tsx` resolves the default (or sole) branch and passes `branchId` into `NewTableDrawer`; drawer now sends the real branchId (+ guards empty). Selector deferred until multi-branch exists. Gate green.

### INFRA-01 — FIXED ✅ — :8090 signup 500 (SV-AUTH-ERR-0112) = servd_dev SCHEMA DRIFT, not a code bug
- **Surfaced by:** TS1 (owner signup 500 after my CORS/admin restart). **Root cause (I pulled the trace):** `find user: ERROR: column "last_seen_at" does not exist (SQLSTATE 42703)`. **servd_dev was at migration v15; code is at v26** (11 behind; `last_seen_at` added in migration 000021). The OLD running :8090 binary (pid 68426) was built from a commit BEFORE that query existed, so it masked the drift; my `go run` restart from HEAD exposed it. **Fix:** migrated servd_dev 15→26 (forward-only, data preserved: 214→216 businesses). Signup now 201 SV-AUTH-OK-0001 with token. :8091/servd_qa2 was always at 26 (migrated fresh) so TS2 never hit it.
- **This is a real go-live-relevant finding:** whatever process deploys must run migrations; a prod DB behind the code = this exact 500 on the write path. Flag for Feranmi's go-live checklist.

## Infra provisioned for the campaign (all on :8090 AND :8091 now)
- CORS widened to 5173–5177 (owner/kitchen/waiter were blocked). AUTH_REDIRECT_ALLOWED_ORIGINS set to the same.
- Admin super_admin seeded: **qa-admin@servd.test** (login via OTP 000000 → verified SV-ADMIN-OK-0002 + token on both instances).
- Generous rate limits (5000/10m) so a hard adversarial run isn't throttled; rl:* redis keys can be cleared on demand to reset a window instantly.

---

## O02 — SECOND FIX (TS2 caught my first fix was incomplete; reworked)
- **TS2 re-tested my first O02 fix in-browser and it STILL reproduced** — correct catch. Root cause of the miss: my `restoredRef` was a `useRef` INSIDE AuthProvider, but StrictMode's unmount→remount is a GENUINE remount → fresh instance → `restoredRef=false` again → the restore effect's 2nd `/auth/me` still fired. (TS2's point 1, exactly right.)
- **Rework (shipped):** moved the restore latch to MODULE scope — `restorePromise` singleton in `packages/api/src/context/auth-context.tsx`. `restoreSession()` creates ONE /auth/me promise; every AuthProvider mount (incl. the StrictMode remount) awaits the SAME promise → there is no second wave at all. Reset to null on login/logout so a fresh session re-restores. The `api-client.ts` `lastRefresh` 3s cache stays as the second layer (prod parallel-query / two-tab races).
- **Verification:** (a) gate green (typecheck+lint+build api/owner/kitchen/waiter). (b) MECHANISM PROVEN against REAL :8091 — a faithful 2-wave simulation (signup→refresh#1 rotates→200; refresh#2 200ms later) now hits the cache and does NOT fire a 2nd /auth/refresh with the consumed token → both waves keep the session (pre-fix: 2nd refresh 401→logout). Script: scratchpad/qa/o02-mech-test.mjs. (c) Clean BROWSER reload-demo could NOT be isolated by me OR TS1 — the owner/kitchen SPA guard redirects to the (dead) AUTH_BASE_URL before a refresh token can be seeded into localStorage, and init-script seeding re-clobbers the rotated token on reload (rig artifact, not the app). → asked TS2 (who reproduced the original) to re-verify in-browser with the new build.
- **Note for go-live:** the redirect target AUTH_BASE_URL defaults to localhost:5173 (dead locally) — owner+kitchen have no in-app login, so an unauthenticated user has no local way in. Env-dependent (prod points at the real accounts host) but it's a from-zero gap worth confirming the prod value.

---

## Admin app — CLEAN (both passes)
- TS1: 10 PASS/0 FAIL. TS2: 18 PASS/0 FAIL, 1 P3 (generic refund-error msg). Admin is the strongest of the 5: real data on :8091, suspend/reactivate lifecycle + audit log, money ops have two-step confirms + Sensitive labels + irreversibility warnings, realm isolation holds (owner token → admin endpoint = opaque 401).

## ARCHITECTURAL NOTE (go-live / post-QA) — admin's auth model is O02-IMMUNE BY DESIGN
- Admin uses an in-memory access token + an httpOnly cookie (`credentials:'include'`), **no client-managed rotating refresh token**. On reload it just re-fetches /admin/me (2×, both 200) and stays authed — there is NO refresh-rotation race, so O02 cannot occur there.
- O02 exists ONLY because owner/kitchen/waiter use a client-held refresh token that the backend rotates+invalidates on each use (the race). My fix (module-scoped single-flight restore + refresh-result cache) closes the race, but **the deeper/robust fix is architectural**: move owner/staff auth toward the admin model (httpOnly refresh cookie, no client rotation to race). Flag for Feranmi's post-QA auth decision — not a QA fix, a design direction surfaced by TS2.

---

## G01 (P2) — FIXED ✅ + browser-verified against real backend
- Fix (apps/guest/src/data/use-cart.ts): the bad-token catch now maps `err.isForbidden() || err.code === 'SV-MENU-ERR-0005'` (plus the existing 404/not-found) to the `not-found` kind. Backend's 403 anti-enum response → "Table not found / Scan QR code again / Enter a different code" instead of the "connection error" loop.
- VERIFIED in-browser on real :8091: navigated guest to /BADCODE999 (real 403 SV-MENU-ERR-0005) → "Table not found" screen with both recovery buttons renders correctly (screenshot taken). Gate green (guest typecheck+lint+build).

---

## FIX LOG (mid-run, per Feranmi's "fix blockers immediately" policy — 2026-12-20)

### O02 — FIX ATTEMPT 3 (tactical; Feranmi chose "dedupe + harden refresh now" over the durable admin-model migration)
Prior attempts: (1) restoredRef latch inside AuthProvider — FAILED (StrictMode remount = fresh instance → latch reset; TS2 proved). (2) module-scoped `restorePromise` single-flight for `/auth/me` + `lastRefresh` 3s result-cache in `doRefresh` — PARTIAL (dashboard now fully restores; but TS2 traced a 3rd `/auth/me` + 2nd `/auth/refresh` ~235ms later from a StrictMode-duplicated effect, refreshing with the already-rotated token → logout; me=3 refresh=2 stream=2).

Attempt 3 (this session) — makes the outcome robust regardless of the exact micro-timing:
1. **api-client.ts** — on a refresh verdict of `false`, before `tokenStore.clear()`, tolerate a *recent successful* refresh: if `lastRefresh.ok && within TTL`, RETRY the request with the fresh token instead of logging out. A 401 that races a just-succeeded rotation is stale, not a dead session.
2. **api-client.ts** — `doRefresh` no longer lets a *failed* refresh overwrite a still-fresh *success* in `lastRefresh` (two racing refreshes consume the rotated token in sequence; the 2nd's legit reject must not shadow the 1st's success).
3. **sse-client.ts** — added a synchronous `connecting` latch so StrictMode's mount→unmount→remount (and a login/restore `restartIfSubscribed`) can't open a 2nd `/stream`. Released on handshake-done, error/cleanup, and `stop()`; guards `subscribe()`, `restartIfSubscribed()`, and `connect()` entry.
- typecheck + lint green on @servd/api. **Awaiting TS2 browser-verify** (TS2 owns the working init-script rig that seeds a refresh token before page JS — the only rig that can repro O02 in a browser; my rig + TS1's both bounce to the dead 5173 host before seed).
- Durable fix (move owner/staff to admin's httpOnly-refresh-cookie, no-client-rotation model) logged as the real go-live fix — Feranmi deferred it; tactical unblocks testing now.

### O04 — FIXED + confirmed (both agents re-verified). table-create now takes a real branchId (useBranches query → defaultBranchId prop → NewTableDrawer submits it; empty-branch guard with clear error).
### G01 — FIXED + browser-verified on :8091. use-cart.ts bad-token catch maps 403/SV-MENU-ERR-0005/forbidden → not-found kind → "Table not found" screen (no more connection-error retry loop).
### INFRA — FIXED. servd_dev was 11 migrations behind code (v15 vs v26) → signup 500 (last_seen_at missing). `migrate up` 15→26, data preserved. GO-LIVE NOTE: deploy MUST run migrations.

---

## NEW FINDINGS (reported by agents; to coordinator-verify at reconciliation)

### W-01 (P1) — waiter cold-boot PIN login is STRUCTURALLY IMPOSSIBLE (TS1, waiter pass)
- `/auth/pin/verify` sits behind `m.auth` and requires a `CurrentPrincipal` (a valid JWT already present). It is a re-auth-within-session (session-expired re-lock), NOT a cold login. Live-confirmed: logged-out device → /waiter/login → PIN 4321 → `POST /auth/pin/verify` → 401 → "Wrong PIN. Try again."
- So a fully logged-out waiter / fresh device can NEVER sign in. Worse than O-00 (owner/kitchen bounce to a login that *works*; waiter bounces to a PIN that can't auth from cold). Message is also misleading (no session ≠ wrong PIN).
- **Product decision needed:** a first-login path for waiter (OTP/handoff to mint a session, THEN PIN as re-lock), or at minimum a "session expired — sign in again" message on a principal-less 401. **Coordinator: to verify + fold into go-live blockers.**

### W-02 (P3) — waiter cold lock leaks `?? 'there'` fallback: avatar "T", "Welcome back, there", "Not there?" when user is null (TS1).

### O05 (P2) — owner "Publish" produces a DRAFT guests can't see (TS2, owner pass). To verify.
### O06 (P3, contract drift) — FE `GET /owner/business/branches/:id` (use-business.ts:19 useBranch, called from restaurant-switcher.tsx:26 with homeBranchId) → backend never registered that route (business.routes.go:77-84 has /branches, /branches/:branchId/areas, /branches/:branchId/devices but NO GET /branches/:branchId) → 404 SV-REQ-ERR-0404 ×3 per owner page load. Handled gracefully (falls back to literal "Main branch", no crash). Fix: backend add GET /branches/:branchId OR FE derive from the already-200 list. To verify.

### O02 — FIX ATTEMPT 4 (root cause: dual module instance; globalThis-shared state)
TS2's decisive diagnosis: @servd/api evaluates TWICE under Vite + StrictMode's remount (same dual-instance class the owner vite.config.ts lines 19-24 document from sprint 010's toast split). dedupe + optimizeDeps.exclude do NOT hold on the StrictMode remount. So fixes 1-3's module-level singletons (restorePromise, lastRefresh/refreshing, SseClient connecting-latch) were each DUPLICATED — each instance had its own empty state → no dedupe across the two waves. TS2's trace proved it: wave-2 /auth/me 234ms later fired a REAL /auth/refresh with the consumed token despite a fresh lastRefresh (because wave-2's instance had its own empty lastRefresh), and stream=2 (two connecting latches).

Fix 4 (this session): new packages/api/src/services/global-singleton.ts — `getShared()` returns `globalThis[Symbol.for('servd.api.shared')]`, created once. Symbol.for resolves through the cross-realm global symbol registry → every module copy shares ONE state object, robust regardless of how many times the module evaluates. Rewired all three onto it:
- api-client.ts: `refreshing` + `lastRefresh` → getShared().auth
- sse-client.ts: the `sseClient` singleton + the token-store→stream subscription → getShared() (one client, one connecting latch, one subscription)
- auth-context.tsx: restore single-flight promise → getShared().restore (login/logout reset it there)
typecheck + lint green. AWAITING TS2 re-verify (fresh restart). This is the construct that specifically beats module duplication; if it still logs out, the global bucket itself is duplicated (would imply a separate realm e.g. worker/iframe) → pivot to durable cookie model.

---

## NEW FINDINGS (E2E #4 staff lifecycle, TS2) — to coordinator-verify
### O07 (P2) — owner UI staff disable/remove/role-change are STUBS but backend NOW supports them. staff-tab.tsx:89 comment says "Role change / disable / remove aren't on the backend yet (only invite) — actions toast, flagged." But DELETE /owner/staff/<id> works live (SV-AUTH-OK-0013, list→0). So owner can invite but cannot revoke/re-role from the product; buttons only toast. Stale assumption. Fix: wire disable/remove→DELETE, role-change→PATCH; drop the stub.
### O08 (P3) — PATCH /owner/staff/<id> {status:"inactive"} → 200 "Staff member updated" but status stays active (silent no-op success on unsupported field). Backend should honor or reject, not silently succeed. UI doesn't call it today. Backend-side.
### GO-LIVE NOTE (E2E #4, EXPECTED not a bug) — removed staff's old JWT keeps working until its 15-min expiry (JWT no-revoke v1, per backend decision). Flag for go-live risk acceptance: a removed/compromised staff retains access up to 15 min. Backend carries a `sid` for a future denylist.
### VERIFIED CLEAN (E2E #4) — invite→login→scope→remove all correct; homeBranchId POPULATED (old GAP-12 showstopper is GONE); aud=staff realm correct; perms exactly [take-orders,table-calls,mark-served,collect-payments,print-bills,sold-out]; cross-realm 403/401 no privilege leak.

---

## O02 — TS1 INDEPENDENT VERIFY (owner + kitchen) PASS
TS1 (real-browser, non-clobber reload, rebuilt @servd/api + restarted): owner authed→reload×3 STAYS AUTHED; kitchen authed→reload×2 STAYS AUTHED (upgrades TS1's earlier K-06 INCONCLUSIVE→PASS). HAR shows the StrictMode double-refresh but the singleton dedupe absorbs it. (TS1's build may have been fix #3; fix #4 globalThis version is strictly more robust — TS2 doing authoritative fix-4 re-verify.) So O02 is VERIFIED FIXED on owner+kitchen by one agent; waiter has a separate routing issue (W-10, below), not a logout.

## NEW FINDINGS (TS1 deep-owner + waiter)
### W-10 (P2) — waiter reload lands on PIN lock while session is LIVE (routing strand, NOT logout)
- TS1: authed waiter, reload → /waiter/login (PIN lock) though refresh token present + in-SPA pushState to /waiter/calls immediately renders authed Calls. Login route (router.tsx:43-44) sits outside RequireAuth and has NO authed→app bounce.
- COORDINATOR DIG: this is a PRODUCT-MODEL issue, not a unilateral fix. waiter-me-screen.tsx:94 `logout = () => navigate(WAITER.LOGIN)` does NOT clear the session — the PIN lock is a DELIBERATE re-lock that keeps the session alive (figma "Me · Session expired (PIN)"). So "authed + on lock" is the DESIGNED state, indistinguishable from the strand via `user != null`. Adding an authed→Calls bounce would break the intended "Log out of this device → PIN lock" flow. BUNDLED with W-01 into one waiter-auth-model decision for Feranmi.
### O05/TS1 (P2) — the prep-time placeholder (O01's "18 mins / 2 mins faster") ALSO leaks into Reports Summary on a 0-order biz (2nd surface). reports-summary-screen.tsx:174-179 (code comment admits placeholder). Needs —/no-data fallback. SAME root as O01. (Note: TS1's "O05/O06" numbering collides with TS2's O05/O06 — these are TS1-prefixed; reconcile labels at merge.)
### O06/TS1 (P2) — payout-request modal documented "capped at available balance" but client doesn't enforce cap (only guards account + amount>0). No-account path safely short-circuits. Backend-verify handoff: confirm POST /owner/payouts rejects amountMinor>available (expect insufficient-balance code).
### VERIFIED CLEAN (TS1 deep-owner) — Finance money core (Sales/Payout-requests/Payout-accounts) all honest ₦0.00 + correct empty CTAs, NO fabricated money anywhere. Reports 4/5 tabs honest (Summary has the placeholder). Go-live money confidence: good.

## LABEL-COLLISION NOTE for final merge
TS1 and TS2 both independently used O05/O06. Distinct findings:
- TS2 O05 = "Publish makes a draft guests can't see"; TS2 O06 = "GET /branches/:id 404 route".
- TS1 O05 = "prep-time placeholder in Reports Summary"; TS1 O06 = "payout cap not client-enforced".
Renumber under a single scheme at reconciliation.

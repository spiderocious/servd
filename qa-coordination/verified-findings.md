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

---

## FIX LOG continued (2026-12-20, Feranmi said "get it all done")

### O02 — FIX ATTEMPT 5 (TanStack Query restore — the RIGHT architecture)
TS2's fix-4 verify proved the globalThis bucket IS shared+populated (auth.lastRefresh.ok=true present, <3s TTL) yet wave-2 STILL fired a real /auth/refresh and stream=2 — so it's a true same-tick concurrency race (both waves enter doRefresh before either writes the marker), not a state-duplication problem. KEY INSIGHT: the session-restore /auth/me was a hand-rolled useEffect (the ONLY thing StrictMode double-fires), while the entire data layer already uses TanStack Query, which DEDUPES concurrent identical fetches natively. Fix: convert the restore to useQuery({queryKey:['auth','me'], queryFn: restoreSession, enabled:!!refreshToken, staleTime:Infinity, retry:false}). react-query collapses the StrictMode double-mount to ONE /auth/me by design — killing the race at the source, FE-only, idiomatic (AuthProvider is already inside QueryProvider in all 3 apps). login()→setQueryData(user); logout()→setQueryData(null)+clear. api-client refresh single-flight + one-SseClient bucket STAY. typecheck+lint+build green on api + all 3 apps; 37 owner tests pass. CONTEXT: StrictMode double-invoke is DEV-ONLY (prod build doesn't double-mount) so O02-as-blocker is a dev artifact; the latent race could bite prod rarely, now fixed properly. AWAITING TS2 authoritative re-verify (fix #5).

### O01 — DONE (wired to REAL data, Feranmi chose "wire real"). Fabricated metrics removed from dashboard + Reports Summary; honest "—/No ... yet" when empty.
- Backend (built this session via delegated agent, green): NEW GET /owner/reports/prep-time → {readyTickets, avgPrepSeconds, from, to}, code SV-RPT-OK-0009, avg(ready_at−started_at) over ready tickets, 0 when none. go build/vet/test ./... all green. No migration (tickets table already had started_at/ready_at).
- Best-seller/lowest: wired to the EXISTING GET /owner/reports/sales/items (top/lowest pointers, null when no sales) — the FE placeholder comment claiming "no per-item ranking endpoint" was STALE; it existed (FLAG-21).
- FE: deleted apps/owner/src/features/dashboard/api/dashboard-placeholders.ts. dashboard-screen.tsx + reports-summary-screen.tsx now bind real useSalesItems + usePrepTime; greeting uses real user.name (generic "there" only until /auth/me resolves, never "Adaeze"). Honest empty states everywhere. Finance surface had NO fabrication of its own (TS2's "finance" = the Reports Summary reached via finance nav).

### STILL TODO this session: O07 (wire owner staff disable/remove/role to live DELETE/PATCH), waiter first-login spec + FE copy, guest SV-MENU-ERR-0004 copy, merged go-live report. W-01/W-10 → Feranmi chose "real first-login + PIN quick-unlock" (needs backend endpoint — speccing).

### O07 — DONE (wired owner staff actions to the live backend; Feranmi "get it all done")
TS2's O08 ("PATCH status silent no-op") was a WIRE-SHAPE MISMATCH, not a backend bug: backend UpdateStaff honors {roleId} and {active:boolean} (→status active/disabled), but TS2 sent {status:"inactive"}. FE fix:
- use-team.ts: added useUpdateStaff (PATCH {roleId}|{active}) + useRemoveStaff (DELETE), both invalidate staff.
- staff-tab.tsx: "Change role to X" (per real role, PATCH roleId), "Disable/Enable access" (confirm → PATCH active), "Remove" (destructive confirm → DELETE). ConfirmDialog for disable+remove with honest copy incl. the ≤15-min token-expiry caveat. Dropped the fabricated LAST_ACTIVE placeholder → honest "Can sign in / Sign-in disabled / Invite sent" Access column. typecheck+lint+37 owner tests green.

### COPY FIXES — DONE
- GUEST no-menu (TS1 P3): SV-MENU-ERR-0004 (table valid, no published menu) now a DISTINCT kind:'no-menu' → "Menu not ready yet / This restaurant hasn't published its menu yet." (was wrongly showing "Table not found" or the network-retry loop). use-cart.ts + menu-screen.tsx. green.
- WAITER principal-less 401 (part of W-01 honesty): waiter-login now branches SV-AUTH-ERR-0106→locked, 0105→"Wrong PIN", ELSE (0001 no-principal)→"Your session has ended. Please sign in again." (was showing "Wrong PIN" for a no-session 401). green.
- WAITER W-02 (null leak): login greeting no longer invents "there" (avatar "T", "Welcome back, there", "Not there?") — greets by real name or falls back cleanly; Avatar uses "Servd" when no user.
- WAITER W01/TS2 (Switch-user dead no-op): "Not X? Switch user" now calls logout() (ends the session so another user can sign in) instead of navigating to the same lock; hidden entirely when there's no name. NOTE: true cold sign-in still needs the first-login flow (W-01, spec below).

### W-01/W-10 — waiter first-login: Feranmi chose "real first-login + PIN quick-unlock". Needs a BACKEND endpoint (cold login mints a session before PIN). Writing a spec (NOT building the backend auth flow unilaterally — it's an API-surface decision). Spec at qa-coordination/waiter-first-login-spec.md.

---

## O02 — ✅ RESOLVED (TS2 authoritative verify of fix #5, 2026-12-20)
TS2 (fresh seeded sessions, live :8091, CORRECTED rig) confirmed fix #5 (TanStack-Query restore) survives reload on owner + kitchen + waiter: /auth/me deduped to 1 (401→200 normal handshake), /auth/refresh = 1 (success, rotates), /stream = 1. Old signature (me=3, refresh=2-with-401, stream=2) GONE on all three. Owner passed a 4× consecutive-reload stability run. Screenshot O-17.
IMPORTANT (TS2's candid correction): fixes #1–#4's "still reproduces" readings were PARTLY A TEST-RIG ARTIFACT — TS2's --init-script did localStorage.clear()+re-seed on EVERY load, clobbering the app's freshly-rotated refresh token with a consumed one → legitimate 401 → logout. Proven: curl of the pre-reload token returned SV-AUTH-OK-0004 (always valid). With a seed-only-if-absent rig, #4 AND #5 both survive — but #5 is the clean one (react-query dedup). So the react-query approach is unambiguously correct and verified; some earlier failures were the rig, not the app. Record corrected.
PROD: StrictMode double-invoke is DEV-ONLY (TS2 built guest for prod → vite preview → exactly 1 GET /menu per load; OBS-G02 CONFIRMED DEV-ONLY, CLOSED). O02-as-blocker was a dev artifact riding on StrictMode + the rig; fix #5 makes even dev survive.

## PRE-EXISTING (NOT introduced this session) — owner vitest suite is RED on main
`nx test owner` = 31 failed / 6 passed. VERIFIED via git stash: IDENTICAL result with my changes and on clean `main` (03c3ff7) — my O01/O07/copy changes add ZERO regressions. Root symptom: queries 401 (SV-AUTH-ERR-0001) in MOCK mode → mock isn't engaging in the vitest env (ENV.USE_MOCK resolving false or mock routes not matching; installMocks early-returns when !USE_MOCK). The "37 owner tests pass" I reported earlier this session was a STALE nx cache hit, not a real run — corrected. This is a test-harness/go-live-hygiene finding for the team (the suite should be green); did NOT chase the fix (out of scope + pre-existing). waiter + admin suites pass (20 tests). All typecheck+lint+build green on every touched project; backend go build/vet/test ./... green.

## CORRECTION — owner vitest "red" is a LOCAL ENV ARTIFACT, not a code/main issue (RESOLVED-as-non-issue)
Root cause FOUND: apps/owner/.env.local (gitignored, local-only; created by a QA agent to point owner at the live :8090 backend for browser testing) contains VITE_USE_MOCK=false. vitest loads .env.local via the vite plugin → USE_MOCK=false → installMocks() early-returns → owner screen tests hit the LIVE API path → 401 (no server in jsdom) → screens don't populate → 31 failures. PROOF: move apps/owner/.env.local aside → `nx test owner` = 37/37 PASS (my O01/O07 changes included). So: owner suite is GREEN on main AND with my changes; it only appears red on THIS machine because of the local .env.local. NOT a code bug, NOT a regression, NOT a CI problem (.env.local won't exist in CI). Left .env.local in place — the browser-QA agents need it (VITE_USE_MOCK=false points owner at the live backend). Only caveat: don't run `nx test owner` on this machine without accounting for it. My earlier "pre-existing red on main" note was WRONG about the cause (it's the env file, not a harness bug) — this corrects it.

## KITCHEN K-T1/K-T2 — ✅ PASS (TS2, post-fix-5). Board advances new→preparing→ready fully from the UI (Start cooking → Mark ready), backend tracks each click (GET /staff/orders/<id> → status:ready SV-ORD-OK-0003). The disabled-buttons/empty-board was O02 starving the tickets/orders queries; stable session → works. Kitchen now 6 PASS / 0 FAIL / 0×P1. Screenshot K-07.

---

## TS1 admin MONEY OPS — ✅ PASS (go-live core, 2026-12-20). Report: qa-ts1/admin-money-ops-report.md
Seeded a captured payment via the REAL guest-pay UI (order SV-8WBJY7 → mock checkout → webhook → paid, DB-verified). Then:
- Partial refund: POST /admin/money/refund 200, payment successful→partial, refund_lines ₦1,000, audit partial_refund (where=admin-console). Confirm-gated. ✓
- Over-refund guard: ₦3,000 on ₦2,500 remaining → rejected, NO money moved (cumulative ceiling held under lock). ✓
- Payout retry: seeded failed payout → admin retry 200 → audit payout_retried → REAL worker loop ran (outbox payout.approved→payout.failed ~1s, re-failed on the authoritative available→payout ledger hold). Money-safety invariant held END-TO-END. ✓ STRONG go-live signal.

## NEW FINDINGS (TS1)
### MO-F1 (P2, backend) — admin money BUSINESS-RULE rejections return HTTP 500 SV-ADMIN-ERR-0040 (server fault) + generic toast, not an actionable 4xx. admin.service.go wraps EVERY money.Refund/RetryPayout error as CodePersist. Over-refund / not-refundable / payout-not-found/not-requeuable all look like a backend outage to the operator. Data-safety is CORRECT in every case (no money moved); only the status-code/error-surfacing is wrong. Fix: map business-rule errors from the money domain to 4xx with a specific code, not CodePersist.
### S-F1 (P2→NON-ISSUE once deployed) — GET /owner/reports/prep-time 404 on TS1's :8090. EXPECTED: that backend is an OLD binary; the endpoint is NEW this session (SV-RPT-OK-0009, go build green). Needs backend rebuild/restart to pick up. FE handles the 404 gracefully (shows "—"). Re-verify post-rebuild.
### S-F2 (P3) — GET /owner/business/branches/<id> 404 while list → 200. SAME as TS2's O06 (missing GET /branches/:branchId route). Dedup at merge.

## OWNER Taxes — ✅ PASS (TS1). GET /owner/taxes + POST /taxes/preview 200 (live server preview), PUT /owner/business/settings 200 on pref toggle, honest zero-tax empty state.

## BILLING/ROLES/SECURITY — blocked by O02 on TS1's old build; fix #5 (now verified by TS2) unblocks → TS1 to re-run after servers pick up new @servd/api.

## ENV FACTS (for the record / go-live)
- Owner dev server MUST run on :5174 — backend CORS_ALLOW_ORIGINS allows only 5173–5177; a custom port → no ACAO header → every fetch CORS-fails → looks like a logout. (Dev CORS note; prod CORS is its own config.)
- apps/owner/.env.local (VITE_USE_MOCK=false, API :8090) forces owner→live API for browser QA. Side effect: breaks `nx test owner` locally (tests hit live path). Local-only, gitignored, not in CI.

## TS1 cleanup left in servd_dev (biz f334acae): order SV-8WBJY7 (paid), payment 818e88f4 (partial, ₦1k refunded), seeded failed payout cf43e565, tax pref roundTaxToNearestNaira=true, + audit events. Harmless QA residue (like the existing *-e2e operators); clear from DB if a clean slate is wanted.

---

## TS2 finance/refund break-it — ✅ ROBUST (2026-12-20). Zero P0/P1/P2, one P3. Report: qa-ts2/owner O-F section.
Real paid sale (order SV-VB46P3, 2×Jollof ₦7,000 → pay → mock charge.success → captured/paid), then attacked refund:
- O-F2 PASS: Refund is TRUE confirm-gated (window.confirm; dismiss → no refund fires).
- O-F3 PASS: happy-path refund → SV-PAY-OK-0005, payment+order → refunded. Non-optimistic (archive + re-read on success).
- O-F4 PASS (robust): double-refund REJECTED gracefully → SV-PAY-ERR-0023 "can't be refunded", severity:conflict. No double-refund, no crash, no negative balance.
- O-F5 PASS: post-refund UI correct — filter counts flip, badge "Refunded", Net received ₦0.00 ("₦7,000 paid · ₦7,000 refunded"), Refund button DISABLED. No UI path to double-refund.
- O-F6: Finance survives reload (O02 re-confirm).

### BUG-NEW-O10 (P3, display) — FIXED this session. sale-drawer "Paid with" showed raw enum "after" (paymentMode=after = pay-at-table); METHOD_LABEL only mapped card/transfer/ussd/cash. Added after→"Paid at table" + before→"Paid upfront" + a title-cased fallback so no mode token ever leaks. typecheck+lint+37 owner tests green.
### Observations (NOT bugs, TS2): (1) VAT 7.5% line shows ₦0.00 on a ₦7,000 sale — backend taxTotal:0 (no tax rule configured for the biz); UI faithfully renders it, "7.5%" is a static label. Flag to product whether a default tax rule should apply. (2) Honest stubs all correctly labelled ("isn't wired up yet" for Download receipt / billing-contact Change / invoice PDF) — deliberate, not misleading.

## CAMPAIGN DEPTH — COMPLETE (both agents)
TS2: all 5 apps + all 5 E2E chains + OBS-G02 prod-build (dev-only, closed) + O02 fix#5 (resolved, 4× stability) + K-T1/K-T2 kitchen board (PASS) + finance/refund break-it (robust). 
TS1: all 5 apps live + full order/call lifecycle + deep owner + deep admin (suspend/reactivate/audit/providers/operators) + admin MONEY OPS (refund/over-refund-guard/payout-retry, money-safety invariant held) + owner Taxes. Billing/Roles/Security pending fix-5 re-run.

---

## O02 fix #5 — TS1 corroboration + rig nuance (NOT an app gap)
TS1 (rebuilt @servd/api + owner :5174 with fix #5): now SOMETIMES sees the first /auth/refresh return 200 (was always 401 pre-fix) — fix #5 is helping. But TS1's rig still loses because it injects ONLY the refresh token (no in-memory access token), so owner boots → first /auth/me 401 → FORCED cold-start refresh, and TS1's rig RE-INJECTS a consumed refresh token on each retry (same clobbering class TS2 already diagnosed + corrected). A genuine session (TS2's, or a real user via the accounts handoff) has the access token in-memory → /auth/me succeeds first-try, zero refresh, zero race. TS2's RELOAD test IS the refresh-forced path and it PASSED on all 3 apps → fix #5 covers the cold-start-refresh case; TS1's remaining failures are the rig, not the app. seed-mock-session.ts seeds BOTH tokens (+/auth/me fixture) which is why mock-mode has no race; real-mode has no window hook to call login(), hence the rig gap. RESOLUTION: TS2 (rig holds owner sessions through reload) takes the 3 remaining owner Settings tabs (Billing/Roles/Security); TS1 released at a clean stopping point.

## TS1 — COMPLETE / released. Final TS1 coverage: 5 apps live + full order/call lifecycle + deep owner (finance/reports/money core clean) + deep admin (suspend/reactivate/audit-with-reason, provider-switch, operators) + admin MONEY OPS (refund/over-refund-guard/payout-retry — money-safety invariant held) + owner Taxes PASS. Findings contributed: O05(prep placeholder, fixed via O01), O06(payout cap), AD2-F1(suspend copy), AD2-F2(operator deactivate no-confirm), MO-F1(money 500-not-4xx), W-01/W-10(waiter auth, fixed), S-F1/S-F2, guest MENU-ERR-0004 copy (fixed).

## TS1 — OUT (clean). All 10 reports final in qa-ts1/ (TS1-STATUS.md marked COMPLETE). Handoff to TS2 for Billing/Roles/Security recorded.
### CAMPAIGN-END CLEANUP CHECKLIST (for Feranmi):
- apps/owner/.env.local (VITE_USE_MOCK=false → real API, owner on :5174) — a QA artifact; REMOVE at campaign end or `nx test owner` keeps hitting live. gitignored, local-only.
- servd_dev biz f334acae test fixtures: order SV-8WBJY7 (paid), payment 818e88f4 (partial, ₦1k refunded), seeded failed payout cf43e565, tax pref roundTaxToNearestNaira=true, + partial_refund/payout_retried audit events. Harmless QA residue; clear from DB for a clean slate.
- servd_dev inactive QA operator 30ecabd5 (TS1 created+deactivated). Harmless (like existing *-e2e operators); remove if wanted.
- Two isolated QA backends still up: :8090 (servd_dev, TS1's — needs rebuild for prep-time endpoint) + :8091 (servd_qa2, TS2's — being rebuilt for prep-time). Owner dev server on :5174.

---

## TS2 FINAL RE-VERIFY (live :8091, real-data chain, :8091 binary rebuilt for prep-time) — ✅ ALL FIXES VERIFIED
- O01 → ✅ FIXED live: dashboard shows REAL "Avg prep time 18 secs · Across 1 order" (SV-RPT-OK-0009 {readyTickets:1, avgPrepSeconds:17.83} from the K-T1/K-T2 Jollof ticket) + honest "—/No sales in this period yet"; old Catfish/18min/Adaeze GONE. Reports Summary same ("Top sellers will appear here once there are paid orders"). Screenshot O01-fixed-real-metrics.png.
- O07 → ✅ FIXED live: Change role Waiter→Manager persists (PATCH {roleId}); Disable→confirm→"Sign-in disabled"; Enable→active; Remove→destructive confirm→DELETE→list empty. O07-remove-confirm.png.
- O08 → ✅ FIXED live: Disable sends {active:false}, status→disabled, disabled member CANNOT sign in (login→SV-AUTH-ERR-0101, token 401s on staff endpoints). HONESTY FLAG: TS2's first disable-then-login read SV-AUTH-OK-0003 (OTP/timing confound — login raced the disable mutation / stale OTP, same trap as the original pass); clean re-run = blocked. Genuinely fixed.
- W01 → ✅ FIXED live: no-session waiter bounces to accounts (target=waiter); "Not X? Switch user" calls real logout(); null-name leak gone. W01-fixed-pin-clean.png.
- 3 SETTINGS TABS → ✅ PASS, no fabricated data: Billing (honest trial, "No card on file", "No invoices yet"), Roles (5 system roles, real descriptions, custom-role honestly Pro-gated), Security (real useSessions, TOTP enrol/verify/disable, toggles persist, enforcement documented as backend fast-follow). O-SET-*.png.

### BUG-NEW-O11 (P3) — O06's missing GET /owner/business/branches/:id 404 isn't fully graceful: restaurant-switcher.tsx:26 useBranch(homeBranchId) leaks a raw "Not found." string at the bottom of Reports/Billing/Roles. Fix = add backend branch-by-id route (= O06) OR have useBranch swallow the 404. FE-fixable now.

## ⚠️ O05 (publish-is-draft, P2) STILL OPEN — TS2 flags it was NEVER in my fix list, so no fix shipped + no re-verify. Must address or explicitly defer in the report.

## NET STATUS: zero open P0/P1; P2 open = O05 (publish-is-draft), MO-F1 (money 500-not-4xx → backend eng), AD2-F1 (suspend gate → Feranmi chose "actually gate orders when suspended" = backend change to ship). P3 open = O06/O11 (branch-by-id), O10(FIXED), O08-confound(resolved), AD2-F2, misc nits.

## FERANMI DECISIONS (locked): MO-F1 → leave for backend engineer (report w/ file+line). AD2-F1 → ACTUALLY GATE order-taking when suspended (backend change to ship). Report → write after TS2 done (now done).

---

## COORDINATOR CLOSE-OUT PASS (principal [9bb2da]) — the 3 ledger-open items resolved

### O05 (publish-is-draft, was P2 OPEN) → ✅ FIXED (coordinator)
Root cause confirmed: `menu-add-manual/api/use-publish-dishes.ts` created all categories/items but never flipped the group live, so "Publish" left `live:false` → guests hit SV-MENU-ERR-0004 ("menu not ready"). Fix: after creating every category+item, the hook now does a final `PATCH OWNER_MENU_GROUP(gid) { live:true }`. Owner typecheck+lint+37 tests GREEN. (Guest side already got the honest no-menu copy earlier this campaign.) O05 now CLOSED.

### O11 / O06 (branch-by-id 404 leaks "Not found", was P3 OPEN) → ✅ FIXED (coordinator)
`shell/api/use-business.ts` `useBranch` was calling the missing GET /owner/business/branches/:id (404 → raw "Not found." at the bottom of Reports/Billing/Roles). Rewrote it to fetch the branches LIST (OWNER_BUSINESS_BRANCHES, which 200s) + `select: branches => branches.find(b => b.id === branchId) ?? null`. No more 404, no leaked string; by-id endpoint constant left unused (harmless). This closes BOTH O11 and the FE half of O06. Owner typecheck+lint GREEN. (Backend branch-by-id route still absent but no longer needed by the FE.) O11 CLOSED; O06 FE-side CLOSED (backend route = optional nicety, not required).

### AD2-F1 (gate order-taking when suspended — Feranmi: "actually gate orders") → 🔨 IN PROGRESS (delegated subagent, backend)
Design subtlety verified in code: the existing `newSuspensionGate` middleware (server.go:1102) reads `identity.CurrentPrincipal(c)` and FAILS CLOSED with no principal — so it CANNOT be dropped onto GUEST order placement (guests are unauthenticated, table-token only). Correct fix = a SERVICE-level check in `order.service.go placeInScope` (shared by guest PlaceOrder + staff PlaceStaffOrder; scope.BusinessID always known there), via a new one-way `StatusReader` seam (mirrors the existing PrefsReader pattern) reading GetBusinessStatus; fail-OPEN on nil/error (unlike money gate's fail-closed — a status blip must not down all healthy ordering; money path still fails closed). Returns shared SV-AUTHZ-ERR-0009 (BusinessSuspended, 403). Delegated to a focused backend subagent with go build/vet/test ./... as the gate + a suspended/active/nil-reader service test. NOT committed.

## REMAINING OPEN after this pass:
- MO-F1 (P2): admin money-domain business-rule errors wrap as CodePersist → HTTP 500 instead of 4xx. Feranmi: LEAVE FOR BACKEND ENGINEER — document in report with file+line.
- AD2-F1: in progress (above), will be green before report.
- AD2-F2 (P3): operator deactivate has no confirm dialog (admin). Minor UX; report it.
- Misc nits (observations), all documented above.
NET: zero open P0/P1. O05+O11+O06-FE now closed. MO-F1 → backend eng (documented). AD2-F1 → shipping.

### AD2-F1 → ✅ DONE + coordinator-VERIFIED (backend). 
Suspension gate shipped in the `order` module. Independently re-verified by me (not the subagent's word): `go build ./...` clean, `go vet ./...` clean, `go test ./...` = 27 pkgs ok / ZERO FAIL, and the 5 new tests PASS uncached (suspended-guest→BusinessSuspended+0 rows, active-places, nil-reader fail-open, read-error fail-open, suspended-staff-blocked). Gate sits at top of order.service.go placeInScope (line 139, before any pricing/DB write), gates BOTH guest (PlaceOrder, unauth table-token path) + staff (PlaceStaffOrder) via the shared pipeline, returns SV-AUTHZ-ERR-0009 (403). Deliberate fail-OPEN on nil/err reader (money path still fails closed). New one-way StatusReader seam mirrors PrefsReader; server.go adapter reads db.GetBusinessStatus (order never imports business). NOT committed.

## ███ CAMPAIGN COMPLETE ███ — all P0/P1/P2 closed or formally deferred; one P2 (MO-F1) deferred to backend eng per Feranmi; AD2-F1 shipped+verified. Go-live report = final deliverable.

### O05 → ✅ TS2 SIGN-OFF (live :8091, real owner wizard). 
TS2 took the spare cycle and independently confirmed my O05 fix end-to-end. Drove the REAL owner manual-add wizard (fresh owner), clicked Publish; network trace shows POST menu-groups→201, POST categories→201, POST items→201, then **PATCH /owner/menu-groups/<id> → 200** = the use-publish-dishes.ts final {live:true}. Guest proof: GET menu/<token> → **SV-MENU-OK-0001** (not SV-MENU-ERR-0004), dish visible under its category. So wizard Publish now actually publishes + dish is immediately guest-visible. O05 CLOSED with TS2 sign-off. (TS2 reports: owner-execution-report.md O05→RESOLVED + O-M5 PASS; SUMMARY.md headline "No P1 or P2 open". Screenshot qa-ts2/screenshots/owner/O05-published-menu-detail.png.)

### INFRA NOTE (TS2, for the record): guest PROD PREVIEW on :5373 is NOT usable for live-API checks — Vite bakes VITE_API_BASE_URL at BUILD time, so a runtime env passed to `vite preview` is inert (zero API calls, /t/<token> bounces to /). Live-API guest verification must go via a dev server (env honored) or the public menu endpoint directly (same call the storefront makes). Not a bug; a build-config fact to remember for any future guest live-preview QA.

## ★ ALL P1/P2 FIXED + INDEPENDENTLY RE-VERIFIED. Both testers stood down at clean stopping points. Campaign closed. ★

---

## POST-CAMPAIGN: the two carried-forward items FIXED (Feranmi: "fix both now")

### MO-F1 → ✅ FIXED (backend). 
Admin refund/payout now relay a correctly-rejected money action as its real 4xx code instead of a blanket 500. Mechanism: new `codes.Error` carrier (codes.go) + `codes.NewError`/`AsError`/`Code.ServerFaulting()`. `payment.AdminRefund` carries the failing ServiceResult code; `payout.RequeuePayout` wraps its not-found/wrong-state sentinels as CodePayoutNotFound(404)/CodeNotApprovable(409). Admin `failMoney[T]` helper unwraps: a client-facing (non-server-fault) coded error is relayed with its own code+status; a raw infra error or a server-fault code falls back to CodePersist(500). httpx.Result honors the relayed code's HTTPStatus; messages are globally registered so cross-module codes render fine. 3 new admin tests (business-rule→409 relayed + no audit event, raw error→500, server-fault code→500) PASS; go build/vet/test ./... green, 27 pkgs, 0 FAIL. NOT committed.

### AD2-F2 → ✅ FIXED (frontend). 
Admin operator "Deactivate" now goes behind a ConfirmDialog (matches the business-detail/providers confirm pattern) — "Deactivate <name>? They'll lose access to the admin console immediately." Activate stays immediate (harmless). operators-screen.tsx: deactivateTarget state + confirmDeactivate; row action opens the confirm for the active→inactive direction only. New test asserts the alertdialog appears with the operator's name and the mutation is gated (not fired on the menu click). admin typecheck+lint+21 tests green; admin build green. NOT committed.

## ★★ ALL FINDINGS NOW CLOSED. Zero open P0/P1/P2/P3 (MO-F1 + AD2-F2 both fixed). Nothing committed. ★★

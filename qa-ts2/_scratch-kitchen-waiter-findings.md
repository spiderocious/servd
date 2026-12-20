# Kitchen + Waiter — scratch findings (raw)

## Infra note (not a product bug): Vite command-lock collision across the two QA passes
`nx dev kitchen` failed: "Found another Vite dev process for this project at http://localhost:5175 (PID 31788). Pass --bypass-lock." The two QA passes share the SAME web/ checkout on disk; Vite's per-project command-lock (keyed on project dir) collides when both passes run the same app. Workaround: `--bypass-lock`. Worth telling infra; isolated backends/DBs don't isolate the Vite lock. (guest/owner started fine earlier only because ts1 hadn't locked those projects yet.)

## KITCHEN

### E2E CHAIN #2 (guest order → kitchen) — order VISIBLE ✓ but actions BLOCKED by O02
- Entry: kitchen uses the SAME shared AuthProvider + cross-app-redirect guard (apps/kitchen/src/app/guards.tsx) — no in-app login (PIN kiosk is sprint-011). Got in by seeding the owner session (owner has all perms).
- Board at /kitchen/display shows the guest's order LIVE: column "New (1): Table T1 · SV-8PP4FE · 1× Grilled Tilapia · Start cooking". Timer 2:00. Preparing/Ready empty. Screenshot K-01-kitchen-entry.png. ✓ The owner→guest→kitchen data handoff WORKS (order bf30550e / ref SV-8PP4FE / ticket 5b6fb3a3, status new).
- BUT: "Start cooking" and "Mark … done" buttons are DISABLED (snapshot: both [disabled]). Advancing the ticket is impossible via UI.
- Root cause = O02 (see below): the board's tickets query (GET /staff/branches/<id>/tickets?status=all) never resolves client-side — it's caught in the shared-AuthProvider token churn (console: GET /auth/me failed SV-AUTH-ERR-0001 during load; the tickets Fetch shows no completion). `ticket` stays undefined → `actionDisabled={... || (order.status!=='ready' && !ticket)}` (kitchen-board-screen.tsx:177-178) → buttons disabled.
- PROOF the data path is fine: in-page fetch of the SAME tickets URL with a valid bearer → HTTP 200 SV-ORD-OK-0040, 1 ticket, status new. So it's NOT a kitchen-logic bug; it's O02 starving the query of a valid token.
- Consequence: O02 doesn't just break reload — it can leave the kitchen board READ-ONLY (orders visible, cannot advance), i.e. it degrades the kitchen's core live function. Raises O02's real-world severity. Screenshot K-02-ticket-preparing.png (buttons disabled, board stuck on New).

### O02 reload→logout CONFIRMED on kitchen (2nd of 3 shared-auth apps)
Reload /kitchen/display → exact O02 sequence: /auth/me 401 → /auth/refresh 200 → /auth/me 200 → 2nd wave /auth/me 401 → /auth/refresh **401** → logout → hard redirect to `http://localhost:5173/login?target=kitchen&redirect_uri=http%3A%2F%2Flocalhost%3A5275%2Fauth%2Fcallback` (dead host). Screenshot K-03-reload-logout.png. Blast radius now confirmed: owner + kitchen (waiter next).

## TODO kitchen/waiter
- Try to advance the ticket by re-seeding a fresh token + acting FAST before the 2nd auth wave (to test the kitchen state machine itself, separate from O02).
- Waiter: open, confirm O02 reload-logout (3rd app), check waiter sees the order/table (E2E #2 cont.) + waiter-call (E2E #3).
- Staff lifecycle (E2E #4): owner invites staff → staff logs in (PIN/OTP) → scope correct → deactivate → access lost.

## WAITER

### Kitchen state machine WORKS at API level (UI blocked by O02)
Advanced the guest's ticket via API: POST /staff/tickets/<id>/start → SV-ORD-OK-0042 "Ticket started"; POST .../ready → SV-ORD-OK-0043 "Ticket ready". So the kitchen flow is sound server-side; only the kitchen UI is blocked by O02. (Order bf30550e now status ready — good for waiter-serve E2E.)
Also noted: on a 2nd kitchen open, the board showed New 0 / Preparing 0 / Ready 0 — the ORDERS query also got starved by O02 and the board rendered EMPTY (order invisible), i.e. O02's effect on the kitchen board is non-deterministic: sometimes order-with-disabled-buttons, sometimes empty.

### Waiter entry is graceful (in-app PIN lock) — better than owner/kitchen
Cold boot → /waiter/login PIN keypad ("Welcome back, there / The app locked while you were away. Enter your 4 digit PIN."). In-SPA <Navigate> (guards.tsx), NOT a dead-host bounce. Screenshot W-01-login-cold.png.

### BUG-NEW-W01 — "Switch user" on waiter login is a dead no-op; no sign-in path for a new/different waiter (P2)
**File:** apps/waiter/src/features/waiter-login/waiter-login-screen.tsx:137 — `onClick={() => navigate(ROUTES.WAITER.LOGIN.absPath)}` navigates to the SAME screen it's on. Clicking "Not <name>? Switch user" does nothing (URL unchanged). Verified live.
**Context:** the screen is PIN-only (@figma "Session expired (PIN)"), POST /auth/pin/verify {userId: user?.id ?? 'usr_me', pin}. It assumes a RETURNING user whose session expired (needs a known user.id). There is NO email/OTP or "sign in as someone else" path. The real staff PIN-kiosk login is sprint-011 (per guard comments).
**Impact:** on a fresh device, after a full logout (user=null → userId falls back to 'usr_me'), or for a different waiter, there is no way to authenticate from this screen — and "Switch user", the one affordance that should cover it, is inert. For the empty-DB/from-zero pass: a brand-new waiter cannot log into the waiter app at all. P2 (stopgap screen, full login deferred to 011 — but the dead button is a concrete defect regardless).
**Fix:** either wire "Switch user" to a real identify/sign-in flow (email+OTP or a user picker), or disable/remove it until 011; and make the screen handle the no-known-user case.

### E2E CHAIN #2 (order → waiter serve) — FULLY VERIFIED in UI ✓
- Waiter Orders screen showed the guest's order (kitchen had marked it ready): "Table 1 · SV-8PP4FE · Ready · 1× Grilled Tilapia · ₦4,500 · Mark as served". Screenshot W-03-orders-ready.png.
- Clicked "Mark as served" → POST /staff/orders/bf30550e-.../serve → **200**. Board updated live: "Ready to serve 0 / In kitchen 0 / **Served 1**", "Nothing at the pass", "YOUR SHIFT TODAY: 1 served". Screenshot W-04-served.png.
- No contract drift. The full order lifecycle guest→kitchen(ready)→waiter(served) works end-to-end in-UI. (To isolate O02, kitchen's ready-step was advanced via API because the kitchen BOARD buttons are O02-blocked — see kitchen section — but the SERVE step here was a real UI click and the order surfaced correctly in the waiter app.)

### E2E CHAIN #3 (guest calls waiter → waiter sees + resolves) — FULLY VERIFIED in UI ✓
- Guest placed call: POST /calls/<token> {reasonId:"Order more", note:"QA E2E test call"} → 201 **SV-CALL-OK-0001** "A waiter has been called." (call e8218716…, status waiting, estimate 90s).
- Waiter Calls screen surfaced it correctly: "1 table is waiting / Waiting 1" — card **WAITING · TABLE 1 · "Order more" · From a guest · "QA E2E test call"**. Right table + right reason + right note. No contract drift. Screenshot W-05-calls.png.
- Clicked "Accept call" → POST /staff/calls/e8218716…/accept → **200** → card moved to "Mine 1 / YOU'RE ON IT · On it · 0:14", actions became "Call for help" + "Mark as done". Screenshot W-06-call-accepted.png.
- Clicked "Mark as done" → POST /staff/calls/e8218716…/done → **200** → "Done 1 / 1 answered today / 0 waiting", toast "Call marked as done", call cleared from floor ("No one is waiting"). Screenshot W-07-call-done.png.
- Call lifecycle (waiting→accepted→done) works cleanly end-to-end. PASS.

### O02 reload→logout CONFIRMED on waiter (3rd of 3 shared-auth apps) — graceful landing
Reload /waiter/calls → exact O02 double-restore race in the network trace:
  - 1st `GET /auth/me` → **200** (first StrictMode restore succeeds)
  - 2nd `GET /auth/me` → **401** → `POST /auth/refresh` → **401** (SV-AUTH-ERR-0104; second restore reuses the already-rotated refresh token)
→ session dropped → lands at **/waiter/login** (in-app PIN lock: "The app locked while you were away. Enter your 4 digit PIN."). Screenshot W-08-after-reload.png.
**Blast radius now fully confirmed: owner + kitchen + waiter all share AuthProvider and all log out on reload.** Difference is only the landing: owner/kitchen hard-bounce to the dead localhost:5173 accounts host (blank/error), waiter degrades **gracefully** to its own PIN lock. Admin is exempt (separate aud:admin realm, no refresh token). So O02 is one shared root cause with three different surfaces; waiter's is least harmful but the session is still lost on every reload. (And note W01: once logged out on waiter, "Switch user" is a dead end — so the graceful PIN lock is itself a trap for a user who isn't the last-known one.)

---

## ⚠️ O02 FIX RE-TEST (2026-12-20, after coordinator shipped the fix) — STILL REPRODUCES (P1 REOPENED)
Coordinator reported O02 fixed (auth-context.tsx `restoredRef` latch + api-client.ts `doRefresh` 3s result cache). **Verified the fix IS live in the running dev servers** (curl of :5274 served module shows `restoredRef` 4×; source mtime 11:44, api dist rebuilt 11:47). **Re-tested reload on all 3 shared-auth apps — O02 STILL happens on every one:**
- OWNER (/owner/tables → reload) → bounced to dead `localhost:5173/login?target=owner...`. Waves: me 401 → refresh 200 → me 200 → me 401 → refresh **401**. Screenshot O-13-reload-o02-fixed.png.
- KITCHEN (/kitchen/display → reload) → bounced to dead `localhost:5173/login?target=kitchen...`. Same 5-request double-wave. Screenshot K-04-reload-o02-recheck.png.
- WAITER (/waiter/orders → reload) → PIN lock /waiter/login (graceful). Same double-wave. Screenshot W-09-reload-o02-recheck.png.
- Signature identical every time: wave-1 (me401→refresh200→me200) succeeds, then ~235ms later wave-2 (me401→refresh**401**) logs out. The ~235ms gap = StrictMode unmount→remount of AuthProvider.

**Why the fix doesn't hold (hypothesis for the FE team, from reading the code + trace):**
1. `restoredRef` is a `useRef(false)` **inside** AuthProvider. React StrictMode in dev does mount → **unmount** → remount. On the unmount React discards the fiber; the remount is a FRESH component instance with a FRESH `restoredRef=false`. So the latch only dedupes the double-invoke *within one mount*; it does NOT survive the unmount→remount, so the restore effect fires a 2nd time on the remount → wave 2. A ref cannot latch across a StrictMode remount — the latch needs to live at **module scope** (a module-level boolean/promise), not in a ref/state.
2. The `lastRefresh` 3s cache in api-client SHOULD have short-circuited wave-2's refresh (wave 2 fired ~235ms after wave 1, well inside REFRESH_RESULT_TTL_MS=3000) and returned the cached ok — yet a REAL network `POST /auth/refresh` **401** fired at wave 2. So the cache is being bypassed. Likely: wave-2's `/auth/me` 401 → `doRefresh()` reads `lastRefresh` and returns cached `ok:true` WITHOUT a network call… but then the retried `/auth/me` still 401s because the cached "ok" carries no fresh token into this path, OR (more likely given a real refresh 401 is in the trace) the single-flight `refreshing` promise was already cleared and `lastRefresh` wasn't consulted on this branch / a 2nd module instance. Either way the empirical result is a real refresh-with-consumed-token 401.
**Net:** this is primarily a **dev-only StrictMode artifact** (prod has no double-mount), BUT: (a) it makes every reload in dev log the developer out, which blocks dev/QA badly; (b) owner/kitchen still bounce to a DEAD host on logout regardless of cause (the `localhost:5173` accounts app isn't running — that redirect target itself is a separate P1-ish gap for local dev); (c) the underlying "refresh with an already-rotated token → hard logout" is a real fragility that any genuine double-refresh (two tabs, a retry storm) can still trigger in prod. Recommend: move the restore latch to module scope (survives remount), and/or make `doRefresh` treat a 401 on a token that was *just rotated by a refresh < Xs ago* as "use the current stored token, don't clear." Keeping P1.

---

## ⚠️⚠️ O02 RE-TEST #2 (2026-12-20 ~12:20, after the MODULE-SCOPED rework) — STILL REPRODUCES (P1 still open)
Coordinator shipped a 2nd fix: module-scoped `restorePromise` singleton in auth-context.tsx (`let restorePromise` line 35; `restoreSession()` single-flight 37-48; reset only on login/logout 59/69). **I restarted all 3 dev servers fresh (clean module state) and confirmed the owner server serves the new module (restorePromise ×6).** Re-tested reload on owner/kitchen/waiter — **STILL logs out on every one.** Identical across all three: **me=3, refresh=2, stream=2.**

**BUT the FULL trace (not just auth) reveals the fix DID help and the real culprit is now different:**
```
GET  /auth/me      401   ← wave 1 (restore)
POST /auth/refresh 200   ← rotates to RT2, persisted
GET  /auth/me      200   ← wave 1 restore SUCCEEDS
GET  /owner/business/profile 200          ┐
GET  /owner/staff 200                      │ dashboard FULLY LOADS with RT2's
GET  /owner/reports/summary?range=7d 200   │ access token — ALL queries 200 ✓
GET  /staff/branches/<id>/orders 200       │
GET  /stream 200   ×2  ← TWO SSE connections (StrictMode double-mount, NOT deduped)
                                           ┘
GET  /auth/me      401   ← ~235ms later: a THIRD /auth/me (the fatal 2nd wave)
POST /auth/refresh 401   ← refreshes with an already-consumed token → LOGOUT
```
So: the module-scoped restore singleton **DID fix the restore path** — the dashboard now fully loads and every data query succeeds with the rotated token. The session is alive and working. **Then ~235ms later a 3rd `/auth/me` fires, 401s, triggers a refresh with a consumed token → 401 → logout.** The restore `restoreSession()` singleton does NOT cover this 3rd call.

**New root-cause (refined, for the FE team):**
1. There are **TWO `/stream` (SSE) connections** on reload — the SSE effect double-mounts under StrictMode and is NOT deduped. The 3rd `/auth/me` is almost certainly fired by one of the StrictMode-duplicated effects (SSE auth bootstrap, or a query retry) going through `apiClient.get(AUTH_ME)` on a path that does NOT consult `restoreSession()`'s singleton — so it races a fresh refresh on the already-rotated token.
2. The `restorePromise` singleton only guards the ONE explicit restore call inside AuthProvider's effect. Any OTHER `/auth/me` (or any authed call that 401s and triggers `doRefresh` AFTER `lastRefresh`'s 3s window or on a 2nd module instance) can still refresh-with-consumed-token → logout. The `lastRefresh` 3s cache should have caught this one (the 3rd call is only ~235ms after refresh#1) — the fact a REAL `/auth/refresh` 401 still fired means the cache is being bypassed (likely: wave-2's `doRefresh` ran before/independently of `lastRefresh`, or a 2nd module instance, or `refreshing` single-flight already cleared).
**The durable fix is architectural** (and I flagged it to the coordinator): move owner/staff auth to the **admin model** — in-memory access token + **httpOnly refresh cookie**, NO client-side refresh-token rotation to race at all. Admin does exactly this and is verified O02-IMMUNE (reload stays authed; see admin-execution-report.md A-R1). Short of that: dedupe the SSE/stream effect under StrictMode, and route ALL `/auth/me`-triggering refreshes through the single-flight+cache so no second refresh can ever fire with a consumed token. **P1 stays open.** Screenshots O-14, K-05, W-10.

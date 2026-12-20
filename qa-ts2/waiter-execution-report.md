# QA Execution Report — Waiter app (`apps/waiter`)

**Date:** 2026-12-20
**Pass:** QA ts2 (`tech support 2 [739fa2]`) — the **empty-DB / from-zero** pass
**Build:** `web/` monorepo, waiter app on Vite 8 (`--bypass-lock`), served `VITE_USE_MOCK=false VITE_API_BASE_URL=http://localhost:8091`
**App:** http://localhost:5276 · **API:** http://localhost:8091 (real Go backend, DB `servd_qa2`, from-zero tenant seeded through the UI/API during this pass)
**Auth:** waiter has its own **in-app PIN screen** (`/waiter/login`); it also shares the cross-app `AuthProvider` (see O02). Session injected for testing by seeding `localStorage['servd.refreshToken']` via `agent-browser --init-script`, from a real owner OTP login (owner holds all staff perms).
**Screenshots:** `web/qa-ts2/screenshots/waiter/`
**Method:** persona-MAX — Mode 1 (agent-browser, real browser) + Mode 2 (source audit). All flows driven in the browser; API used only for session injection + read-only verification. Wiring verified in HAR (all calls hit `localhost:8091`).

---

## Summary

| Area | Pass | Fail | Skip | Blocked |
|------|------|------|------|---------|
| Login / session entry (W-L) | 2 | **1** | 0 | 0 |
| Orders board + serve (W-O) | 4 | 0 | 0 | 0 |
| Calls board (W-C) | 5 | 0 | 0 | 0 |
| Reload / auth resilience (W-A) | 0 | **1** | 0 | 0 |
| Cross-cutting (CC) | — | — | — | — |

**Total: 11 PASS / 2 FAIL.** Findings: **1×P1** (O02 — shared reload-logout, re-confirmed STILL broken after the fix attempt), **1×P2** (W01 — "Switch user" dead no-op / no new-waiter sign-in path). No P0. The core waiter work surfaces (Orders → serve, Calls → accept/resolve) are **solid and correct** end-to-end once a session exists.

**Headline:** the waiter app's live operation is good — orders surface with the right table/ref/items/money, "Mark as served" works, and the full call lifecycle (waiting → accept → done) is clean with correct table + reason + note. The two failures are both **auth/entry** problems: O02 (the shared reload-logout, which on waiter at least lands gracefully on the PIN lock rather than a dead host) and W01 (the PIN screen assumes a known returning user and its "Switch user" affordance is inert, so a brand-new/different waiter has no way in — acute for the from-zero pass).

---

## Pre-flight notes
- Waiter entry is an in-app **PIN keypad** (`/waiter/login`, `waiter-login-screen.tsx`) — "Welcome back, there / The app locked while you were away. Enter your 4 digit PIN." It uses an in-SPA `<Navigate>` guard (not a dead-host bounce), so cold-boot is graceful. `W-01-login-cold.png`.
- Real staff PIN-kiosk login is sprint-011 per guard comments; this screen is a stopgap for an expired session of a *known* user. PIN verify = `POST /auth/pin/verify {userId: user?.id ?? 'usr_me', pin}`.
- Session for testing injected via a real owner refresh token (owner = all perms); the "QA Owner Two" identity shows in the waiter chrome.

---

## W-L — Login / session entry (`/waiter/login`)

| ID | Result | Notes |
|----|--------|-------|
| W-L1 | **PASS** | Cold boot → PIN keypad renders, graceful in-SPA navigate (no dead-host bounce). `W-01-login-cold.png` |
| W-L2 | **PASS** | PIN keypad: digits 0–9 + Delete present; layout correct |
| W-L3 | **PASS (was FAIL — W01 fixed, re-verified 2026-12-20)** | Two fixes confirmed: (1) **a no-session waiter now bounces to the accounts app** `localhost:5173/login?target=waiter&redirect_uri=…5276/auth/callback` (like owner/kitchen) instead of the dead PIN-for-unknown-user — a real sign-in path for a new/different waiter. (2) The "**Not {name}? Switch user**" button now calls real `logout()` (`waiter-login-screen.tsx:156-160`), not a self-navigate no-op; it renders only when a named user is locked (`firstName` present, line 153). The old null-name leak is also fixed (clean "Welcome back", no raw null/`usr_me`). `W01-fixed-pin-clean.png` |

## W-O — Orders board + serve (`/waiter/orders`)

| ID | Result | Notes |
|----|--------|-------|
| W-O1 | **PASS** | Orders board renders with live columns ("Ready to serve / In kitchen / Served") + "YOUR SHIFT TODAY" counter |
| W-O2 | **PASS** | Guest's order (placed + cooked ready) surfaces correctly: "Table 1 · SV-8PP4FE · Ready · 1× Grilled Tilapia · ₦4,500 · Mark as served". Right table, ref, item, money. `W-03-orders-ready.png` |
| W-O3 | **PASS** | "Mark as served" → `POST /staff/orders/<id>/serve` → **200**. Board updates live: "Served 1", "Nothing at the pass", shift counter "1 served". `W-04-served.png` |
| W-O4 | **PASS (E2E #2)** | Full lifecycle verified in-UI: guest orders → kitchen ready → **waiter serves**. No contract drift. (Kitchen's ready-step was advanced via API only because the kitchen BOARD buttons are O02-blocked — see kitchen report — but the serve here was a genuine UI click.) |

## W-C — Calls board (`/waiter/calls`)

| ID | Result | Notes |
|----|--------|-------|
| W-C1 | **PASS** | Calls board renders tabs Waiting / Mine / Done + "answered today / avg response / waiting now" stats |
| W-C2 | **PASS (E2E #3)** | Guest's call surfaces correctly: WAITING · **Table 1 · "Order more" · From a guest · "QA E2E test call"**. Right table + reason + note. `W-05-calls.png` |
| W-C3 | **PASS** | "Accept call" → `POST /staff/calls/<id>/accept` → **200** → moves to "Mine 1 / YOU'RE ON IT", actions become "Call for help" + "Mark as done". `W-06-call-accepted.png` |
| W-C4 | **PASS** | "Mark as done" → `POST /staff/calls/<id>/done` → **200** → "Done 1 / 1 answered today / 0 waiting", toast "Call marked as done", card clears from floor. `W-07-call-done.png` |
| W-C5 | **PASS (E2E #3 whole)** | Complete call lifecycle waiting→accepted→done verified in-UI, no contract drift. Guest call code `SV-CALL-OK-0001`. |

## W-A — Reload / auth resilience

| ID | Result | Notes |
|----|--------|-------|
| W-A1 | **FAIL** | **O02 (P1):** reload `/waiter/orders` → session dropped → lands `/waiter/login` PIN lock. Double-wave trace (me 200 then me 401 → refresh **401**). STILL reproduces after the fix attempt (see below). `W-08-after-reload.png`, `W-09-reload-o02-recheck.png` |

---

## Cross-cutting audit (Mode 2 — source)

| ID | File | Finding | Severity |
|----|------|---------|----------|
| CC-W1 | `features/**` | Tailwind utilities in screens: none observed ✓ | — |
| CC-W2 | `features/waiter-login/waiter-login-screen.tsx:137` | "Switch user" navigates to its own route — dead affordance (root of W01) | P2 |
| CC-W3 | `features/waiter-login/…` | PIN verify falls back to `userId: 'usr_me'` when `user` is null — a logged-out/new user can't produce a valid userId, so PIN login is unreachable from a cold/new state (compounds W01) | P2 |

---

## New Bugs Found

### BUG-NEW-W01 — "Switch user" on waiter login is a dead no-op; no sign-in path for a new/different waiter (P2)

**File:** `apps/waiter/src/features/waiter-login/waiter-login-screen.tsx:137` — `onClick={() => navigate(ROUTES.WAITER.LOGIN.absPath)}` navigates to the **same** screen it is on. Clicking "Not <name>? Switch user" does nothing (URL unchanged). Verified live. `W-02-switch-user.png`.

**Context:** the screen is PIN-only (`@figma "Session expired (PIN)"`), `POST /auth/pin/verify {userId: user?.id ?? 'usr_me', pin}`. It assumes a **returning** user whose session expired (needs a known `user.id`). There is **no** email/OTP or "sign in as someone else" path. The real staff PIN-kiosk login is sprint-011 (per guard comments).

**Impact:** on a fresh device, after a full logout (`user=null` → `userId` falls back to `'usr_me'`), or for a different waiter, there is no way to authenticate from this screen — and "Switch user", the one affordance that should cover it, is inert. **For the empty-DB/from-zero pass this is acute: a brand-new waiter cannot log into the waiter app at all.** And because O02 logs the waiter out on every reload and lands them here, this dead end is easy to hit. P2 (stopgap screen, full login deferred to 011 — but the dead button + unreachable-PIN-for-new-user is a concrete defect regardless).

**Fix:** either wire "Switch user" to a real identify/sign-in flow (email+OTP or a user picker), or disable/remove it until 011; and make the screen handle the no-known-user case rather than falling back to `'usr_me'`.

### O02 — Reload logs the waiter out (P1, SHARED — see dedicated section below)

Reported in full in the kitchen report and below; summarized here because it manifests in the waiter app too. On waiter it's the **least harmful** of the three apps (graceful PIN lock, not a dead host) — but the session is still lost on every reload, and it dumps the user onto the W01 dead end.

---

## O02 — Shared reload-logout — **RESOLVED (fix #5, re-verified 2026-12-20)**

> **UPDATE 2026-12-20 — RESOLVED.** Fix #5 (session restore → react-query `useQuery(['auth','me'])`, which natively dedupes the StrictMode double-mount to one `/auth/me`) closes O02. Re-verified live on waiter: reload `/waiter/calls` → **stays on `/waiter/calls`**, trace `me 401→200 (retry) · refresh 1 (200) · stream 1` — no drop to the PIN lock. All three shared-auth apps (owner/kitchen/waiter) now survive reload; owner additionally passed a 4×-consecutive-reload run. See the owner report's O02 section for the full fix #5 trace + the test-rig note (the earlier "STILL reproduces" readings were partly a `--init-script` rig artifact that re-seeded a consumed token on reload; corrected rig seeds-if-absent). The root-cause history below is retained for context. **(W01 "Switch user" / no-new-waiter-login is a SEPARATE P2 and remains open.)**

### Historical root-cause record (fixes #1–#4, now superseded)

**Scope:** the cross-app `AuthProvider` in `@servd/api` is shared by **owner + kitchen + waiter** (admin is exempt — separate `aud:admin` realm, no refresh token). All three log out on reload.

**Fix status (2026-12-20):** a fix was shipped (`restoredRef` latch in `auth-context.tsx` + `lastRefresh` 3s result cache in `api-client.ts`). **Verified the fix is LIVE** in the running dev servers (curl of :5274's served `auth-context.tsx` module shows `restoredRef` ×4; api `dist` rebuilt 11:47). **Re-tested reload on all three apps — O02 STILL happens every time.**

**Trace (identical on owner/kitchen/waiter):**
```
GET  /auth/me      401
POST /auth/refresh 200      ← wave 1 succeeds (token rotated to RT2)
GET  /auth/me      200
GET  /auth/me      401      ← ~235ms later: StrictMode remount, wave 2
POST /auth/refresh 401      ← refreshes with the now-consumed token → logout
```
- owner → dead `localhost:5173/login?target=owner`
- kitchen → dead `localhost:5173/login?target=kitchen`
- waiter → graceful `/waiter/login` PIN lock

**Why the fix doesn't hold (hypothesis for the FE team):**
1. `restoredRef` is a `useRef` **inside** `AuthProvider`. React StrictMode does mount → **unmount** → remount; the remount is a **fresh** component instance with a **fresh** `restoredRef=false`, so the latch doesn't survive the remount and the restore effect fires a 2nd time → wave 2. The latch must live at **module scope** (module-level boolean/promise) to survive the remount.
2. The `lastRefresh` 3s cache should have short-circuited wave-2's refresh (fired ~235ms later, well inside the 3s TTL) — but a real network `POST /auth/refresh` 401 still fired, so the cache is being bypassed on that branch. Worth checking alongside #1.

**Severity:** mostly a **dev-only StrictMode artifact** (prod has no double-mount), BUT (a) it blocks dev/QA hard — every reload logs you out; (b) owner/kitchen land on a **dead host** (`localhost:5173` isn't running locally — the redirect target is its own local-dev gap); (c) the underlying "refresh with an already-rotated token → hard logout" can still bite in prod on any genuine double-refresh (two tabs, retry storm). **Kept P1.** Suggest: module-scope the restore latch; and/or have `doRefresh` treat a 401 on a token rotated <Xs ago as "keep current token, don't clear."

Screenshots: `W-08-after-reload.png`, `W-09-reload-o02-recheck.png` (+ owner `O-13`, kitchen `K-04`).

---

## Priority fix list
1. **O02 (P1)** — reopened; the first fix attempt doesn't close it. Module-scope the restore latch. Blocks reliable dev/QA across owner+kitchen+waiter; dead-host landing on owner/kitchen is a separate local-dev gap.
2. **W01 (P2)** — wire or remove "Switch user"; make the PIN screen handle a new/logged-out user (or formally defer the full waiter login to sprint-011 and disable the dead affordance until then). Needed for the from-zero pass.

## What passed cleanly (worth stating)
- Orders board + serve: correct table/ref/item/money, live column updates, `POST /serve` 200.
- Calls board: full waiting→accept→done lifecycle, correct table + reason + note, live stats, resolve toast.
- E2E chains #2 (order→serve) and #3 (guest call→waiter) both fully verified in-UI with no contract drift.

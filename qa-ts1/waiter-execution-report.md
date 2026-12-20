# TS1 [eebbc5] — Waiter execution report (Mode-1, LIVE)

**Date:** 2026-12-20 · **App:** waiter (:5176) · **Backend:** :8090 (live, servd_dev @ v26) · **Mode:** mock=**false** (VITE vars verified attached to pid via export-then-launch). Report-only.

## Auth model (differs from owner/kitchen)
Waiter has an **in-SPA PIN lock** at `/waiter/login` (a `<Navigate>` redirect, not an external bounce). The guard shows a spinner during restore, then `!user` → PIN lock. PIN entry calls `POST /auth/pin/verify`.

**Backend fact:** `/auth/pin/verify` is in the `sec` group behind `m.auth` and requires `CurrentPrincipal(c)` — i.e. **a valid JWT must already exist**. The PIN is a *re-auth within a live session* (session-expired re-lock), not a cold first-login.

## Findings

| # | Case | Result | Detail |
|---|------|--------|--------|
| **W-01** | Cold-boot PIN login | **FAIL — P1** | On a logged-out/fresh device (no token): guard → `/waiter/login`; entering PIN 4321 POSTs `/auth/pin/verify` **with no auth header** → backend **401** → screen shows **"Wrong PIN. Try again."** Confirmed live (HAR: `POST …/auth/pin/verify 401`). A fully logged-out waiter **cannot** get in via this screen. The "Wrong PIN" message is **misleading** — the PIN wasn't wrong; there was no session to verify against. Mirrors owner/kitchen O-00 but worse: owner/kitchen bounce to a login that *works*; waiter bounces to a PIN screen that *can't authenticate from cold*. |
| **W-02** | Cold-boot greeting fallback | **FAIL — P3** | With no session, `user` is null so the lock shows avatar **"T"**, **"Welcome back, there"**, and **"Not there? Switch user"** — the `?? 'there'` fallback leaks to a real user. Reinforces that this screen was built only for the re-lock (user-known) case. |
| W-03 | Authed load (intended re-lock path) | **PASS** | Seeded staff session → waiter restores to `/waiter/calls`, top bar shows real staff "TS1 Kitchen Staff", nav Calls/Orders/Tables/Me present. mock=false confirmed. |
| W-04 | Calls screen | **PASS** | Honest empty: "No tables are waiting on your floor", Waiting 0 / Mine 0 / Done 0, "answered today 0", "avg response —". No fabricated data. |
| W-05 | Orders screen | **PASS** | Honest empty: Ready-to-serve 0 / In-kitchen 0 / Served 0, "Nothing at the pass. You'll get a buzz when food is ready.", "served today 0". |
| W-06 | Tables screen | **PASS** | "0 tables yours · 0 open", **Seat walk-in** action present, "No tables are open right now." Honest. |
| W-07 | Me screen + Start shift | **PASS** | "You're not on shift yet. / Start your shift" → click → `POST /staff/shift/start` **200** → UI flips to **On shift**, reveals shift panel (You / Waiter / Taking calls; On-break toggle; Notifications/Appearance/Branch; stats Calls answered 0, Avg response —, Orders served 0; "No areas set for tonight"; End shift / Log out). Top-bar badge flips Off→On. Clean live write. |
| W-08 | End shift + confirm | **PASS** | "End shift" opens a **confirm modal** with a real warning: "You still have open work. Make sure a colleague or your manager knows before you go." Confirm → shift ends. **Verified server-side**: `GET /staff/shift` → `current: null` (clean; no dangling QA state). Good destructive-action guarding. |
| W-09 | Fabricated-metrics check | **PASS (positive)** | All waiter screens show honest empty states / "—" — **no fabricated metrics anywhere** (same positive contrast with owner O01 as kitchen). |

## Positives
- Waiter's self-contained in-app PIN lock is the right shape for a re-lock, and the authed screens are all honest and functional.
- Start/End shift write paths work live against the real backend; End-shift is properly confirm-gated with an operationally sensible warning.
- Export-then-launch confirmed waiter runs truly live.

## Open / to-hand-off
- **W-01 (P1):** cold-boot/first-use PIN login is structurally impossible (verify needs a prior session). Needs a product decision: either a first-login path for waiter (OTP/handoff to establish a session, *then* PIN as the re-lock), or a clearer "session expired — sign in again" message instead of "Wrong PIN" when `/auth/pin/verify` 401s with no principal.
- **W-02 (P3):** suppress the "Welcome back, there / Not there?" fallback when `user` is null.
- Floor/table-assignment and call-answer flows not exercised (no live tables/calls seeded) — same ticket/order-seed dependency as kitchen K-06 note.

---

## O02 re-verify (post-fix, 2026-12-20) — waiter-specific routing finding

After the coordinator's O02 tactical fix (shared @servd/api auth-context), I rebuilt @servd/api and restarted waiter, then tested restore + reload.

### W-10 (P2) — Authed waiter lands on the PIN lock after reload (session is actually live)
- **Fresh-token load:** with a brand-new refresh token seeded, waiter restores and lands **authed at `/waiter/calls`** (correct). HAR: `/auth/me 401 → /auth/refresh 200 → /auth/me 200`.
- **Reload:** reloading lands on **`/waiter/login`** (PIN lock) — reproducible. **But the session is genuinely restored**: the refresh token is still present and an in-SPA `pushState` to `/waiter/calls` immediately renders the authed Calls screen (real staff "TS1 Kitchen Staff", live data). So this is **not** a logout — it's a **routing strand**: the guard sends the user to the PIN lock, and the login route (which sits OUTSIDE `RequireAuth`, [router.tsx:43-44](apps/waiter/src/app/router.tsx#L43-L44)) has **no "already authenticated → return to app" redirect**, so a restored user gets stuck on the lock screen.
- **Contrast:** owner/kitchen, with the identical shared auth-context and the identical backend restore sequence, **stay authed** across reloads post-fix (verified non-clobber reload ×2–3). Waiter's `<Navigate>`-based guard + lock-outside-guard routing behaves differently.

**Caveat (honesty):** the reload re-seed condition differs between apps under this rig — owner/kitchen were reload-tested with a **non-clobbering** init-script (app's rotated token persists, the real-browser condition), while waiter's `agent-browser reload` re-runs its **clobbering** init-script (re-seeds the consumed token). So the waiter reload is not a perfectly clean apples-to-apples O02 test. **However**, W-10's core — *a restored, logged-in waiter is shown the PIN lock while the session is live* — was confirmed independently of the reload (fresh-load authed + in-SPA pushState proves the session is live while the URL sits on `/waiter/login`).

**CORRECTION (coordinator, 2026-12-20):** W-10 is **BY DESIGN, not a bug** — and my originally-recommended fix (authed→CALLS bounce on the login route) was **wrong**. Waiter "Log out" ([waiter-me-screen.tsx:94](apps/waiter/src/features/waiter-me/waiter-me-screen.tsx#L94)) does `navigate(WAITER.LOGIN)` **without clearing the session** — the PIN lock is a *deliberate re-lock that keeps the session alive* (Figma: "Me · Session expired (PIN)" / "The app locked while you were away"). So "authed + on the lock screen" is the **intended** state, indistinguishable from my observed "strand" via `user != null`. An authed→CALLS bounce would **break** that flow (tap "Log out of this device" → instantly bounced back in). W-10 is therefore **re-classified as part of the same waiter auth-model product question as W-01** (cold login vs re-lock vs device-logout-vs-session-logout), bundled for Feranmi's decision. My observation was correct; my fix recommendation was not — recording that for honesty.

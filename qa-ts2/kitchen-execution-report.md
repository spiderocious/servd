# QA Execution Report — Kitchen app (`apps/kitchen`)

**Date:** 2026-12-20
**Pass:** QA ts2 (`tech support 2 [739fa2]`) — the **empty-DB / from-zero** pass
**Build:** `web/` monorepo, kitchen app on Vite 8 (`--bypass-lock`), served `VITE_USE_MOCK=false VITE_API_BASE_URL=http://localhost:8091`
**App:** http://localhost:5275 · **API:** http://localhost:8091 (real Go backend, DB `servd_qa2`, from-zero tenant seeded through the UI/API during this pass)
**Auth:** kitchen shares the cross-app `AuthProvider` + cross-app redirect guard (no in-app login; the PIN kiosk is sprint-011). Session injected for testing by seeding `localStorage['servd.refreshToken']` via `agent-browser --init-script`, from a real owner OTP login (owner holds all staff perms).
**Screenshots:** `web/qa-ts2/screenshots/kitchen/`
**Method:** persona-MAX — Mode 1 (agent-browser, real browser) + Mode 2 (source audit). Flows driven in the browser; API used for session injection + read-only verification, and to **isolate** the backend state machine from the O02-blocked UI.

---

## Summary

| Area | Pass | Fail | Skip | Blocked |
|------|------|------|------|---------|
| Board render / data handoff (K-D) | 2 | 0 | 0 | 0 |
| Ticket advance (start/ready) via UI (K-T) | 0 | 0 | 0 | **2** |
| Ticket state machine (API isolation) (K-S) | 2 | 0 | 0 | 0 |
| Reload / auth resilience (K-A) | 0 | **1** | 0 | 0 |
| Cross-cutting (CC) | — | — | — | — |

**Total (after O02 fix #5, re-verified 2026-12-20): 6 PASS / 0 FAIL / 0 BLOCKED.** Findings: **0×P1** — O02 (the sole blocker) is RESOLVED; K-T1/K-T2 (board advance) and K-A1 (reload) now PASS. No P0. The kitchen **data handoff, state machine, and UI drive** are all correct end-to-end.
_(Original pass, pre-fix: 4 PASS / 1 FAIL / 2 BLOCKED — all three failures were O02 or its downstream board-starvation.)_

**Headline:** the owner→guest→kitchen path works end-to-end in the UI — a guest's order shows on the board live with the right table, ref and items, and the board's own actions ("Start cooking" → "Mark ready") advance it through New → Preparing → Ready with the backend status tracking each click. The earlier "disabled buttons / sometimes-empty board" was entirely a **downstream symptom of O02** starving the tickets/orders queries; with the O02 fix #5 (restore→react-query dedup) the session is stable and the board is fully functional. Re-verified live: order `SV-VB46P3` driven new→preparing→ready by UI clicks, `GET /staff/orders/<id>` confirms `status: ready`.

---

## Pre-flight notes
- Kitchen entry uses the **shared** `AuthProvider` + a cross-app redirect guard (`apps/kitchen/src/app/guards.tsx`) that bounces an unauthenticated user to `AUTH_BASE_URL` (`localhost:5173`, the sprint-011 accounts app — **not running locally**). There is no in-app kitchen login yet. Got in by seeding the owner session.
- Board at `/kitchen/display`.

---

## K-D — Board render / data handoff

| ID | Result | Notes |
|----|--------|-------|
| K-D1 | **PASS** | Board renders columns "New / Preparing / Ready" with live counts + per-ticket timers |
| K-D2 | **PASS (E2E #2 handoff)** | Guest's order appears live: New(1) "Table T1 · SV-8PP4FE · 1× Grilled Tilapia · Start cooking", timer 2:00. The owner→guest→kitchen handoff works (order `bf30550e` / ref `SV-8PP4FE` / ticket `5b6fb3a3`, status new). No contract drift. `K-01-kitchen-entry.png` |

## K-T — Ticket advance via UI (`kitchen-board-screen.tsx`)

| ID | Result | Notes |
|----|--------|-------|
| K-T1 | **PASS (was BLOCKED — unblocked by O02 fix #5, re-verified 2026-12-20)** | With a stable session, the board loads the live order and "Start cooking" is **enabled**. Clicked it in the UI → order moved **New → Preparing** (column heading flips, buttons become "Mark ready"). `K-07-fix5-board-advanced.png` |
| K-T2 | **PASS (was BLOCKED — unblocked by O02 fix #5)** | Advanced **Preparing → Ready** by clicking "Mark ready" in the UI → order card moves to the **Ready** column with a green "Ready 0:00" badge + "Waiting for pickup", toast "Ticket marked Ready". Backend confirms `GET /staff/orders/<id>` → `status: ready` (SV-ORD-OK-0003). The full new→preparing→ready advance was driven entirely through the kitchen UI. `K-07-fix5-board-advanced.png` |

## K-S — Ticket state machine (API isolation — to prove backend is sound)

| ID | Result | Notes |
|----|--------|-------|
| K-S1 | **PASS** | `POST /staff/tickets/<id>/start` → **SV-ORD-OK-0042** "Ticket started" (new→preparing) |
| K-S2 | **PASS** | `POST /staff/tickets/<id>/ready` → **SV-ORD-OK-0043** "Ticket ready" (preparing→ready) |

> K-S confirmed the kitchen flow was sound server-side even while the UI was blocked. **With O02 fix #5 the UI now drives these transitions directly (see K-T1/K-T2 above), so the board is no longer dependent on API isolation.** The earlier non-deterministic empty-board / disabled-buttons behaviour was a downstream symptom of O02 starving the tickets/orders queries of a valid token; a stable session resolves it — re-verified: board loads the order, buttons enabled, full advance works, backend status tracks the UI.

## K-A — Reload / auth resilience

| ID | Result | Notes |
|----|--------|-------|
| K-A1 | **PASS (was FAIL — O02 fix #5, re-verified 2026-12-20)** | Reload `/kitchen/display` → **stays on `/kitchen/display`**, session survives. Trace: `me 401→200 (retry) · refresh 1 (200) · stream 1` — no double-wave, no bounce to localhost:5173. Fix #5 (restore→react-query `useQuery(['auth','me'])` dedups the StrictMode double-mount). See owner report O02 section for full cross-app traces. `K-03-reload-logout.png` (old failure, retained). |

---

## Cross-cutting audit (Mode 2 — source)

| ID | File | Finding | Severity |
|----|------|---------|----------|
| CC-K1 | `features/**` | Tailwind utilities in screens: none observed ✓ | — |
| CC-K2 | `features/kitchen-board/kitchen-board-screen.tsx:177-178` | `actionDisabled` gates on `!ticket`; correct guard in principle, but with O02 starving the tickets query it leaves the board permanently read-only. Consider surfacing a load/error state for the tickets query instead of silently disabling actions. | P2 (resilience) |
| CC-K3 | `apps/kitchen/src/app/guards.tsx` | Unauthenticated/logged-out kitchen bounces to `AUTH_BASE_URL=localhost:5173` which isn't running locally → dead host on every O02 logout. Needs a local-dev story (run the accounts app, or a kitchen-local login). | P1-adjacent (shared with O02) |

---

## New Bugs Found

### O02 — Reload logs the kitchen out AND leaves the board read-only / empty during operation (P1, SHARED) — **RESOLVED (fix #5, re-verified 2026-12-20)**

> **UPDATE 2026-12-20 — RESOLVED.** Fix #5 converted the session restore to a react-query `useQuery(['auth','me'])`, which dedupes the StrictMode double-mount to one `/auth/me`. Re-verified live on kitchen: reload `/kitchen/display` → **stays on `/kitchen/display`**, trace `me 401→200 (retry) · refresh 1 (200) · stream 1` — no bounce, no double-wave. Because the board's read-only/empty behaviour (K-T1/K-T2 BLOCKED) was a *downstream* symptom of O02 starving the tickets/orders queries, the board's actions should now be re-testable with a stable session — recommend a follow-up pass on K-T1/K-T2 now that O02 is closed. See the owner report's O02 section for the full fix #5 trace + test-rig note. The root-cause history below is retained for context.


**Scope:** the cross-app `AuthProvider` in `@servd/api` is shared by **owner + kitchen + waiter** (admin exempt). Kitchen is the worst-affected surface because its core screen is a **live query board**: the O02 token churn doesn't just break reload, it starves the board's `GET /staff/branches/<id>/tickets` and orders queries of a valid token, so:
- `ticket` stays undefined → action buttons disabled (`K-02`), OR
- the orders list never populates → board renders **empty** (`K-S` note).

**Proof the data path is fine (not a kitchen bug):** an in-page fetch of the SAME tickets URL with a valid bearer → **200 `SV-ORD-OK-0040`**, 1 ticket, status new. And the state machine advances cleanly via API (`SV-ORD-OK-0042` start, `SV-ORD-OK-0043` ready). So the backend + contract are sound; O02 is the sole cause of the kitchen UI being unable to read or act.

**Fix status (2026-12-20):** a fix was shipped (`restoredRef` latch + `lastRefresh` 3s cache). **Verified live in the dev servers; STILL reproduces** — identical double-wave (me 200, then me 401 → refresh **401**), dead-host bounce on reload. Full root-cause hypothesis and repro trace are in the waiter report's "O02" section (the restore latch is a `useRef` that doesn't survive StrictMode's unmount→remount; it needs module scope). **Kept P1.**

**Impact specific to kitchen:** a kitchen tablet left on `/kitchen/display` can end up showing orders it cannot advance, or no orders at all, with no error surfaced — the single most operationally dangerous manifestation of O02. Fixing O02 unblocks K-T1/K-T2 (UI ticket advance) directly.

**Evidence:** `K-01-kitchen-entry.png` (order visible), `K-02-ticket-preparing.png` (buttons disabled), `K-03-reload-logout.png` / `K-04-reload-o02-recheck.png` (reload logout, dead host).

---

## Priority fix list
1. **O02 (P1)** — unblocks the whole kitchen UI (ticket advance + reliable board). Module-scope the restore latch. Also fix the dead-host logout landing for local dev (CC-K3).
2. **CC-K2 (P2 resilience)** — give the board a real loading/error state for the tickets query so a starved query shows "reconnecting" rather than silently disabling actions — a good defense even once O02 is fixed.

## Not yet covered (hand-off / later)
- Kitchen-local login (PIN kiosk) — sprint-011; not present, so entry depends on the shared auth + a running accounts app.
- Re-run K-T1/K-T2 (UI ticket advance) once O02 is actually fixed, to confirm the board can drive new→preparing→ready from the buttons (state machine already proven sound via API).

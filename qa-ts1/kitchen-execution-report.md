# TS1 [eebbc5] — Kitchen execution report (Mode-1, LIVE)

**Date:** 2026-12-20 · **App:** kitchen (:5175) · **Backend:** :8090 (live, seeded servd_dev @ v26) · **Mode:** mock=**false** (verified `MOCK check = live`). Report-only.

## Rig (how kitchen was driven live)
Kitchen has **no in-app login** — an unauthed load bounces (O-00) to `:5173/login?target=kitchen&redirect_uri=…:5175/auth/callback`. So:
1. **Launch fix (the key correction):** the earlier kitchen pass silently ran in **MOCK** mode because `VITE_USE_MOCK=false` never attached to the backgrounded `nx dev` child (inline env prefix doesn't cross `&`). Relaunched with **export-then-launch**:
   ```bash
   export VITE_USE_MOCK=false; export VITE_API_BASE_URL=http://localhost:8090
   nohup npx nx dev kitchen --port 5175 --bypass-lock &
   ```
   Verified pid carries both VITE vars; in-app `MOCK check` now reads **"live"** (no "Peppersoup Villa" mock fixture, no `seedMockSession('staff')`).
2. **Staff session:** owner signup "TS1 Staff Rig" → `GET /owner/staff/roles` (found **Kitchen** role, perms take-orders/table-calls/mark-served) → `POST /owner/staff` created "TS1 Kitchen Staff" (SV-AUTH-OK-0009) → `/auth/otp` + `/auth/login {email, code:000000}` → staff refresh token (SV-AUTH-OK-0003, role "Kitchen").
3. Seed that refresh token via `--init-script` before page JS; app's own restore establishes the session.

## Results

| # | Case | Route | Result | Notes |
|---|------|-------|--------|-------|
| K-00 | Unauthed guard bounce | `/kitchen/display` | **PASS** | Correctly redirects to `:5173/login?target=kitchen&redirect_uri=…`. Guard works. Live calls: `/menu/login` 403, `/ref/call-reasons` 200. |
| K-01 | Live auth + board load | `/kitchen/display` | **PASS** | Authed staff → board renders **"Kitchen / TS1 Staff Rig · Main"** (real business, NOT mock). `MOCK check = live`. |
| K-02 | Orders board empty state | `/kitchen/display` | **PASS** | Honest empty: `avg prep today —`, `0 served today`, `0 late`; columns **New 0 / Preparing 0 / Ready 0**, each "No tickets". Correct for a 0-order business. |
| K-03 | Menu tab | `/kitchen/menu` | **PASS** | Honest empty: "Off the menu · 0 / No dishes found / Try a different search or filter." |
| K-04 | Nav present | — | **PASS** | Orders / Menu / Dashboard all rendered and reachable. |
| K-05 | Fabricated-metrics check | board + dashboard | **PASS (positive)** | **No fake data** — `avg prep today` shows "—", not a fabricated figure. **Direct contrast with O01** (owner dashboard fabricates Catfish ₦311,939.32/124 orders/18-min prep on a 0-order business). Kitchen does this correctly. |
| K-06 | O02 reload-no-logout | `/kitchen/display` | **PASS (post-fix, 2026-12-20)** | **Re-verified after the coordinator's O02 tactical fix** (shared @servd/api auth-context module-scoped `restorePromise` single-flight). Rebuilt @servd/api, restarted kitchen, loaded authed, then reloaded ×2 under the real-browser condition (non-clobbering init-script → app's own rotated token persists). **Stays authed both reloads.** HAR shows the StrictMode double-refresh (`/auth/me 401 → /auth/refresh 200 → /auth/me 200`, twice) but the singleton dedupe means the second wave no longer clears the session. Upgraded from the earlier INCONCLUSIVE. |

## Not exercised (needs real tickets)
Ticket transitions (Start cooking → Ready → served), station moves, and break-it on ticket actions were **not** run — the board has **zero tickets** (brand-new business, no orders). To exercise these a live order must first be placed via the guest flow or seeded through the order API; flagged as remaining work rather than faked.

## Positives
- Export-then-launch fully resolves the mock-mode trap; kitchen is a clean live target now.
- Kitchen's empty states are **honest across all three tabs** — no fabricated metrics anywhere (unlike owner O01).
- O-00 guard redirect is correct and carries the right `target`/`redirect_uri`.

## Open / to-hand-off
- **K-06 / O02**: coordinator browser-verify recommended (same SPA-guard seeding wall that blocked O02 part-b on owner).
- Ticket-lifecycle coverage pending a seeded live order.

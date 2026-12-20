# TS1 — Owner Settings tabs execution report

**Agent:** TS1 [eebbc5] · **Date:** 2026-12-20 · **Target:** owner :5174 (real-API) + live local API :8090 / servd_dev
**Scope (coordinator):** Taxes / Billing / Roles / Security tabs. Report-only.

## Access note — how owner was reached (and the blocker that caps this pass)

The owner app has **no login route in dev**: its `RequireAuth` guard (apps/owner/src/app/guards.tsx) hard-redirects a no-session user to `ENV.AUTH_BASE_URL/login?target=owner` — an accounts app that **isn't built in dev** (documented in packages/api/src/mock/seed-mock-session.ts). So owner is only reachable by injecting a real session (refresh token in `localStorage['servd.refreshToken']`).

Two environment facts had to be solved first (both cost real time, both worth recording for TS2/future sessions):
1. **CORS is port-gated.** The backend `CORS_ALLOW_ORIGINS` allow-list is exactly the standard app ports **5173–5177** (verified by preflight probe; an unknown origin gets **no** `Access-Control-Allow-Origin`). A custom port (e.g. 5374) makes every owner→:8090 fetch fail CORS → `restoreSession` catch → `tokenStore.clear()` → redirect to login. **Owner must run on :5174.** I created `apps/owner/.env.local` (`VITE_USE_MOCK=false`, `VITE_API_BASE_URL=http://localhost:8090`) so the app is deterministically real-API regardless of Nx process reuse, and relaunched owner on :5174.
2. **agent-browser `--init-script` flag didn't execute** in an existing session; the **`AGENT_BROWSER_INIT_SCRIPTS` env var on a fresh session DOES** run before page JS (needed to seed the token before the guard reads it).

**BLOCKER (caps this pass): O02 StrictMode double-restore race.** Even with a freshly-minted, verified-valid refresh token clobber-written before load, the owner boot fires the session-restore `/auth/me` **twice** (StrictMode double-invoke), producing **two parallel `POST /auth/refresh`** with the same localStorage token — the first rotates/consumes it, the second sends the now-stale token → **401** → `tokenStore.clear()` → redirect to login. HAR shows the pair `GET /auth/me 401 → POST /auth/refresh 401` ×2. The single-flight dedupe (`refreshState()` anchored on `getShared()`/globalThis, O02 fix #4) IS present in this source build but does not absorb this particular restore race. Landing on the dashboard succeeded **once** (race won) and then failed on 4+ consecutive retries (race lost). This is exactly the restore-race the coordinator's **fix #5** (convert the hand-rolled restore `useEffect` → `useQuery`) targets. **Taxes was fully exercised during the one successful landing; Billing/Roles/Security could not be reached before the race reasserted.**

---

## Taxes tab — **PASS** (fully exercised, real-wired)

- `GET /owner/taxes` **200**, `POST /owner/taxes/preview` **200** on open — the live tax preview recalculates server-side.
- **Settings switches** (Show prices tax-included / Round to nearest naira / Print tax numbers on receipts): toggling "Round to nearest naira" fired **`PUT /owner/business/settings` 200** (merge-then-save of the flat prefs object, per taxes-tab.tsx `saveTaxPref`) and the switch reflected optimistically. Persistence path verified at the network layer.
- **Honest empty state:** "No taxes yet. Add one to start charging it on new orders." + a correct live preview line: "a ₦5,000 dish at a table stays ₦5,000 — no taxes are added on top." Matches the live `/taxes/preview` result for a zero-tax config. No fabricated VAT/service-charge. ✔
- "New tax" affordance present (not driven to completion this pass).

**Verdict:** Taxes is clean — reads, server-side preview, and prefs persistence all work against the real API with honest zero-state.

## Billing / Roles & Permissions / Security — **NOT REACHED**

Blocked by the O02 restore race above (could not hold an owner session long enough to tab across). Recommend re-running after the coordinator's **fix #5** lands, or handing to TS2 if its rig holds owner sessions. The tab bar is present and correct (Profile · Preferences · Taxes · Billing · Staff · Roles & Permissions · Security · Audit log), so navigation is only gated by session stability, not missing routes.

---

## Incidental findings caught on the owner dashboard (while authed)

- **S-F1 (P2 — dashboard/report prep-time 404):** on dashboard load the owner app calls **`GET /owner/reports/prep-time?range=7d` → 404** (endpoint not served by this backend build). This is the real-data wiring for the O01/O05 fabricated prep-time — the FE now *attempts* a real endpoint, but the backend here returns 404, so the dashboard prep-time has no source. (The coordinator reports fix adds `GET /owner/reports/prep-time` with `SV-RPT-OK-0009`; this backend build predates it — re-verify after deploy.)
- **S-F2 (P3 — branch detail 404):** `GET /owner/business/branches/50a6cdb8-…1806f8 → 404` on dashboard load, while the *list* `GET /owner/business/branches → 200`. A single-branch detail fetch 404s; the UI tolerates it (dashboard still renders). Worth confirming the branch-detail route exists / the id is right.

Both are repeated twice (the StrictMode double-invoke, same root as the auth race).

---

## Cleanup note (for Feranmi)
- Created **`apps/owner/.env.local`** (dev: real-API) to force the owner app off mock mode deterministically. Safe to keep for QA; delete to return owner to default mock behavior.
- Left a Taxes pref changed on business `f334acae…` (`roundTaxToNearestNaira = true`) via the real PUT.

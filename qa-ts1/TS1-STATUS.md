# TS1 [eebbc5] — campaign status

**Date:** 2026-12-20 · **Backend:** :8090 (seeded servd_dev, migrated v15→v26) · **Policy:** report-only, no fixes.

## Done (verified, live backend)
| App | Coverage | Key results |
|-----|----------|-------------|
| **guest** | Mode-1 entry + break-it, Mode-2 | **G01 confirmed** (bad code → network-error + retry loop, not "table not found"); 7 adversarial inputs (500-char/emoji/non-Latin/traversal/SQLi/XSS/whitespace) all PASS, XSS-safe; `maxLength` absent on code field (P3). |
| **owner** | Mode-1 (auth/tables/dashboard) + Mode-2 | **O04 confirmed FIXED** (table create → 201); **O02 part-a confirmed** (restore→authed, token rotates+persists); **O01 confirmed** (fabricated Catfish ₦311,939.32/124-orders + 18min-prep shown as REAL on a 0-order/₦0 business — P2 misleading data). |
| **admin** | Mode-1 E2E + Mode-2 | **10 PASS / 0 FAIL.** Full login (email→OTP 000000→console), dashboard (225 biz, live KPIs), businesses list/pagination/server-search/empty-state + break-it search (emoji/traversal/SQLi) all clean. Separate realm → O02-exempt. |
| **kitchen** | Mode-1 LIVE (export-then-launch) + ticket lifecycle | **6 cases PASS** (K-06 upgraded to PASS post O02-fix). Genuinely LIVE (mock=false) → real business. Board/Menu/Dashboard **honest empty states, NO fabricated metrics**. K-00 guard bounce correct. **Ticket lifecycle exercised** (see lifecycle report): guest order → ticket "new" on /kitchen/display w/ live prep timer → "Mark ready" (POST /staff/tickets/:id/ready 200) → Ready column. SSE /stream 200. See kitchen-execution-report.md. |
| **waiter** | Mode-1 LIVE (export-then-launch) | **9 cases, 7 PASS / 2 FAIL.** All 4 screens (Calls/Orders/Tables/Me) honest+working; Start/End shift write live (POST /staff/shift/start 200; End-shift confirm-gated, verified clean server-side). **W-01 (P1): cold-boot PIN login structurally impossible** — `/auth/pin/verify` needs a prior JWT (route behind m.auth), so a logged-out waiter's PIN → 401 → misleading "Wrong PIN". **W-02 (P3): "Welcome back, there" fallback leaks** when user is null. See waiter-execution-report.md. |
| **all 5** | Mode-2 cross-cutting | 0 Tailwind-in-screens, 0 lucide, 0 console.log, 0 raw-DOM; "missing onError" grep = FALSE POSITIVE (handled at call sites). Auth-entry map documented. |

## O02 tactical fix — re-verified (2026-12-20, post coordinator fix)
Coordinator shipped the shared @servd/api auth-context fix (module-scoped `restorePromise` single-flight). Rebuilt @servd/api + restarted servers:
- **owner: PASS** — authed, reloaded ×3 (non-clobber), stays authed. StrictMode double-refresh visible in HAR but session survives.
- **kitchen: PASS** — authed, reloaded ×2 (non-clobber), stays authed. (Upgrades K-06 from inconclusive.)
- **waiter: W-10 (P2)** — authed load lands on `/waiter/calls`, but **reload lands on `/waiter/login`** while the session is genuinely live (in-SPA pushState → authed Calls renders). Routing strand: guard → lock, and the login route (outside RequireAuth) has no "already-authed → return to app" bounce. Needs coordinator browser-verify under real localStorage. See waiter-execution-report.md.

## Infra finding (P1, go-live)
**Schema drift signup 500** — servd_dev was v15 behind code v26 (missing `last_seen_at`, migration 000021) → every owner signup returned 500 SV-AUTH-ERR-0112. Coordinator migrated → fixed. **Go-live relevance:** a prod DB behind the code = this exact 500 on write paths; deploy MUST run migrations.

## Rig issues (surfaced, not product bugs)
1. **Vite command-lock** — needed `--bypass-lock` to run a 2nd dev process per project alongside TS2.
2. **Owner/kitchen have no in-app login (O-00)** — Mode-1 needs session injection: scripted signup → seed `localStorage['servd.refreshToken']` via `--init-script` before page JS → app's own restore establishes the session.
3. **O02 part-b not browser-isolated** — init-script re-seeds the stale (consumed) token on reload → forces a logout that is a RIG ARTIFACT, not the app. Part-b (multi-reload race) confirmed by CODE only (restoredRef + doRefresh cache present/correct); recommend coordinator's own browser-verify.
4. **KITCHEN ran in MOCK mode (RESOLVED)** — its :5175 process did NOT carry `VITE_USE_MOCK=false` (inline prefix doesn't cross `&`). **Fix: export-then-launch** (`export VITE_USE_MOCK=false; export VITE_API_BASE_URL=…; nohup npx nx dev kitchen &`). Kitchen re-run LIVE, mock-mode observations discarded, clean live pass done.

## All 5 apps now have a LIVE pass ✅ (guest, owner, admin, kitchen, waiter)

## Live order + call LIFECYCLE confirmed ✅ (2026-12-20) — the go-live core
Seeded menu+table (table via owner UI, O04-confirmed; menu API-seeded + published live), then:
- **Order:** guest places via UI (`POST /orders/:token` 201, incoming) → worker auto-advances → **preparing** → **kitchen ticket "new" shows on /kitchen/display** with live prep timer → "Mark ready" (`POST /staff/tickets/:id/ready` 200) → **Ready**. **SSE `/stream` 200** on the board.
- **Call:** guest "Call waiter" + reason "Extra plates" (`POST /calls/:token` 201, waiting) → staff **accept** (SV-CALL-OK-0004) → **done** (SV-CALL-OK-0006).
- **Rig note (NOT a bug):** first kitchen staff was in the wrong business (`ffd9614b` vs table's `f334acae`) → board correctly showed 0 (tenant scoping). Verified via psql before concluding; fixed by staffing the right business.
- **P3:** guest shows "Table not found" copy for `SV-MENU-ERR-0004` (no live menu) — wrong; table is valid. See lifecycle-execution-report.md.

## Deep-owner pass done (2026-12-20)
Orders/Menus/Finance(×3)/Reports(×5)/Settings swept. **Finance money core is CLEAN** — all ₦0.00 real zeros, honest empties (go-live confidence OK). New findings:
- **O05 (P2):** fabricated "Average prep time 18 mins / 2 mins faster" leaks into **Reports Summary** on a 0-order biz (same documented placeholder as dashboard O01; 2nd surface). reports-summary-screen.tsx:174-179.
- **O06 (P2):** payout-request modal doesn't enforce the balance cap it documents ("capped at the available balance" comment, but client only guards account+amount>0). No-account path is safe (short-circuits). **Backend-verify:** does `POST /owner/payouts` reject amountMinor > available?

## Deep-admin pass done (2026-12-20) — trust & safety core
Full E2E (operator qa-admin@servd.test). Suspend/reactivate + audit all GREEN:
- Suspend: confirm modal + required reason → POST /suspend 200 → status flips, DB confirms. Reactivate: confirm → 200 → DB active, reason cleared (clean state). **Audit log captures both actions WITH the reason text** — compliance-grade.
- **AD2-F1 (P2): suspend modal OVERSTATES enforcement.** Modal says "stops the business from taking orders" but suspension does NOT stop order-taking — a suspended biz still serves its guest menu (200) and accepts orders (POST /orders 201). The suspension gate (`requireActiveBusiness`) is wired ONLY onto money-moving + payout routes (by design, SV-AUTHZ-ERR-0009) + refresh-session revoke. No gate on guest order/menu paths. Fix: correct copy OR gate ordering. See admin-execution-report.md.

## Deep-admin COMPLETE (2026-12-20) — all major controls GREEN
- **Suspend/reactivate + audit**: confirm-gated, reason-captured, audit trail records both w/ reason. AD2-F1 (P2): modal overstates enforcement (blocks money only, not order-taking).
- **Provider switch**: confirm modal w/ platform-wide warning, `PUT /admin/providers` works, reversible, DB-verified restored to mock.
- **Operators**: invite (POST 201, role assignment) + deactivate (PATCH 200). AD2-F2 (P3): deactivate has no confirm (inconsistent w/ other destructive actions). Left `ts1-qa-readonly` operator Inactive (cleanup note in report).

## Admin MONEY OPS done (2026-12-20) — go-live money core ✅
Captured payment seeded via the **REAL guest-pay UI** (order SV-8WBJY7 → Pay now → mock checkout → `POST /webhooks/mock` charge.success → payment `818e88f4…` **successful** ₦3,500, order **paid**; DB-verified).
- **MO-01 partial refund (PASS):** admin UI `POST /admin/money/refund` 200 → payment **successful→partial**, `refund_lines` ₦1,000, audit `partial_refund` (details.paymentId, where=admin-console). Confirm-gated.
- **MO-02 over-refund guard (PASS):** ₦3,000 on ₦2,500 remaining → rejected, **no money moved** (still 1 refund_line). Cumulative-ceiling invariant held under lock.
- **MO-03 retry non-existent payout (PASS):** rejected, nothing created.
- **MO-04 retry failed payout (PASS):** seeded `failed` payout → admin UI retry 200 → audit `payout_retried` → **real worker loop ran** (`outbox`: `payout.approved` then `payout.failed` ~1s later; re-failed on the authoritative `available→payout` ledger hold, reason "insufficient available balance at execution"). Money-safety invariant held E2E.
- **MO-F1 (P2):** admin money business-rule rejections (over-refund / not-refundable / payout not-found/not-requeuable) are returned as **HTTP 500 `SV-ADMIN-ERR-0040` (server fault)** + generic toast, not an actionable 4xx (admin.service.go wraps every `money.Refund`/`RetryPayout` error as `CodePersist`). Data-safety correct; status-code semantics off. See admin-money-ops-report.md.

## Owner SETTINGS pass — Taxes PASS, rest blocked by O02 race (2026-12-20)
- **Taxes (PASS):** `GET /owner/taxes` + `POST /taxes/preview` 200 (live server-side preview); toggling a tax pref fired `PUT /owner/business/settings` 200 (persistence path verified); honest zero-tax empty state + correct "₦5,000 stays ₦5,000" preview. No fabrication.
- **Billing/Roles/Security: NOT REACHED** — blocked by the **O02 StrictMode double-restore race** on the owner build: a freshly-minted valid refresh token is consumed by the first restore `/auth/me→/auth/refresh`, the StrictMode-second refresh sends the now-stale token → 401 → clear → redirect to the (dev-absent) accounts login. Landed once (race won), failed 4+ consecutive retries. Exactly what coordinator's **fix #5** targets. Re-run Settings after #5, or hand to TS2.
- **Env facts learned (for TS2/future):** owner MUST run on **:5174** — backend `CORS_ALLOW_ORIGINS` = only 5173–5177; a custom port gets no ACAO → every :8090 fetch CORS-fails → logout. Created `apps/owner/.env.local` (real-API) to force owner off mock. agent-browser token injection works only via `AGENT_BROWSER_INIT_SCRIPTS` env on a fresh session (the `--init-script` flag didn't execute).
- **S-F1 (P2):** owner dashboard `GET /owner/reports/prep-time?range=7d → 404` (this backend build has no such route — the real-data wiring for O01/O05; coordinator's fix adds it, re-verify post-deploy).
- **S-F2 (P3):** `GET /owner/business/branches/<id> → 404` while the list `→ 200`; UI tolerates it.

## Still open (depth) — HANDED OFF / closed
- Owner **Billing/Roles/Security tabs → HANDED TO TS2** (coordinator decision 2026-12-20). Blocked on TS1's rig only: cold token-injection seeds just the refresh token, so owner cold-boots with no in-memory access token → forced restore-refresh race. Fix #5 IS working (first refresh now flips 401→200); the residual failures were re-injecting a CONSUMED refresh token each retry (the known clobbering trap). NOT an app gap. TS2's rig holds owner sessions through reload → it takes the 3 tabs.
- Kitchen station-routing; guest full pay flow beyond capture — left as lower-value; core kitchen lifecycle already PASS (TS2, post fix #5).
- Waiter reload (W-10) + O02 waiter verify — coordinator/TS2 confirmed PASS post fix #5.

## ✅ TS1 CAMPAIGN COMPLETE — clean stopping point (2026-12-20)
Coordinator confirmed stand-down. TS1 coverage delivered:
- **5 apps live pass** (guest, owner, admin, kitchen, waiter) + **full order/call lifecycle** (guest→kitchen→waiter, SSE live).
- **Deep owner** (money/finance/reports clean, honest zeros) + **deep admin** (suspend/reactivate/audit, provider-switch, operators).
- **Admin MONEY OPS** — the single strongest go-live signal: money-safety invariant held under over-refund (rejected under lock, no money moved) and payout-retry (real worker loop re-failed on the authoritative ledger balance hold). Captured payment seeded via the REAL guest-pay UI.
- **Owner Taxes** PASS (reads + live preview + PUT persistence).
- **Findings** going into the merged go-live report: MO-F1, AD2-F1, AD2-F2, O05, O06, W-01, W-10, W-02, G01, S-F1, S-F2, guest maxLength, SV-MENU-ERR-0004 copy, infra schema-drift (fixed). Env facts logged (:5174 CORS constraint; apps/owner/.env.local test side-effect).
- Coordinator FIXED this session: O01/O05 (real prep-time), W-01/W-10/W-02 (waiter real first-login + real logout + null-name), infra schema-drift. O06/AD2-F1/MO-F1 logged for backend/product.

## Open findings ledger
- **P1:** W-01 (waiter cold-PIN login impossible — product decision w/ W-10); G01 (guest bad-code copy "table not found" vs real anti-enum 403). Infra P1: schema-drift signup 500 (fixed; deploy must migrate).
- **P2:** O01+O05 (fabricated "18 min" prep on dashboard + reports summary, 0-order biz) **[coordinator: FIXED — wired to real GET /owner/reports/prep-time]**; O06 (payout client cap unenforced — backend-verify); AD2-F1 (suspend modal overstates: blocks money not orders) **[logged, product choice]**; W-10 (waiter re-lock keeps session) **[FIXED — real logout]**; **MO-F1 (money business-rule rejections surface as 500 not 4xx)**; **S-F1 (owner dashboard prep-time 404 on this build — fix pending deploy)**.
- **P3/nit:** guest maxLength on code field; guest "Table not found" copy for SV-MENU-ERR-0004 (no live menu); W-02 ("Welcome back, there" null leak) **[FIXED]**; AD2-F2 (operator deactivate no confirm); **S-F2 (owner branch-detail 404 while list 200)**.
- **Coordinator FIXED this session:** O01/O05 (real prep-time), W-01/W-10/W-02 (waiter real first-login + real logout + null-name), infra schema-drift. O06/AD2-F1 logged/handed off.

Artifacts: guest-, owner-, admin-, kitchen-, waiter-, lifecycle-, **admin-money-ops-**, **owner-settings-**execution-report.md · mode2-audit-and-auth-map.md · this file. Screenshots under qa-ts1/screenshots/{guest,owner,admin,kitchen,waiter}/.

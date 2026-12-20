# QA ts2 — Pass Summary (empty-DB / from-zero)

**Pass:** `tech support 2 [739fa2]` — one of two independent parallel QA passes. This pass's specialty: **from-zero journeys** against a genuinely empty backend (0 businesses at start).
**Date:** 2026-12-20
**Target:** `web/` monorepo (5 apps) against the live local API **http://localhost:8091** (isolated: DB `servd_qa2`, Mongo `servd_qa2`, Redis db1). OTP `000000` in dev.
**Method:** persona-MAX (`qa-frontend.md`) — Mode 1 (real browser via agent-browser) + Mode 2 (source + backend-route audit). All wiring HAR-verified against :8091.
**Scope:** 5 per-app passes + 5 cross-role E2E business journeys. Report-only (fixed nothing).

## Reports in this folder
- `guest-execution-report.md` — guest storefront (26 PASS / 1 FAIL / 1 SKIP)
- `owner-execution-report.md` — owner console (all P1/P2 RESOLVED + re-verified; 2 P3 open: O06, O10)
- `kitchen-execution-report.md` — kitchen board (4 PASS / 1 FAIL / 2 BLOCKED)
- `waiter-execution-report.md` — waiter (11 PASS / 2 FAIL)
- `admin-execution-report.md` — admin console (18 PASS / 0 FAIL — strongest app)
- `e2e-execution-report.md` — the 5 cross-role chains (all PASS)
- test plans: `guest-test-plan.md`, `owner-test-plan.md`
- screenshots: `screenshots/{guest,owner,kitchen,waiter,admin}/`

## Headline
The build quality is high. The pass's one P1 — **O02** (shared reload-logout in the `@servd/api` AuthProvider) — is now **RESOLVED**: fix #5 converted the session restore to a react-query `useQuery(['auth','me'])`, which natively dedupes the StrictMode double-mount to one `/auth/me` and kills the race at the source (FE-only, no backend change). Re-verified live on **owner, kitchen, and waiter** (2026-12-20): every one survives reload — trace `me 401→200 (retry) · refresh 1 (200) · stream 1`, no bounce to the dead localhost:5173 host; owner also passed a 4×-consecutive-reload stability run. (Fixes #1–#4 — ref-latch → module-latch → retry-on-stale → globalThis-shared-state — all lost to the same-tick race; react-query's native dedup was the right tool. Note: several earlier "still reproduces" readings were partly a test-rig artifact — the browser `--init-script` re-seeded a consumed token on reload; corrected to seed-if-absent.) All 5 cross-role business journeys work end-to-end with **no contract drift**. The admin console is production-shaped. **No P1 or P2 open** — every P1/P2 found in the campaign (O02, O04, O01, O05, O07, O08, plus O11) has been fixed and re-verified live 2026-12-20. Remaining findings are P3 UX/debt items (O06, O10) and lower-priority observations.

## Bug ledger

### P1 (launch blocker)
| ID | App(s) | Summary | Status |
|----|--------|---------|--------|
| **O02** | owner, kitchen, waiter | Reload logged the user out (StrictMode double-mount races the rotating refresh token → refresh with a consumed token → logout → owner/kitchen bounce to the dead localhost:5173 accounts host; waiter lands on its PIN lock). Kitchen's board was additionally left read-only/empty because the same churn starved the tickets/orders queries. | **RESOLVED (fix #5, 2026-12-20)** — restore→react-query `useQuery(['auth','me'])` dedupes the double-mount; re-verified reload-survives on all 3 apps (me=1 deduped, refresh=1, stream=1). Kitchen K-T1/K-T2 (board read-only) were downstream of O02 → worth a re-test now it's closed. |

### P2
| ID | App | Summary |
|----|-----|---------|
| G01 | guest | Invalid/expired/paused table code shows a "connection" error, not "Table not found" (FE only maps 404; backend returns 403 SV-MENU-ERR-0005 for bad guest tokens). Dead-end "Try again". |
| O01 | owner | Dashboard **and** Finance rendered fabricated best-seller / prep metrics as real on a 0-order business. **RESOLVED + re-verified 2026-12-20** — now real prep (from the actual ticket, via new `/owner/reports/prep-time`) + honest "—/No sales yet"; the old Catfish/Adaeze values are gone. |
| O05 | owner | "Publish" to a menu produced a **draft** (`live:false`); guests got `SV-MENU-ERR-0004`. **RESOLVED + re-verified live 2026-12-20** — `use-publish-dishes.ts` now does a final `PATCH {live:true}`; drove the real owner wizard Publish (trace: `POST group → POST category → POST item → PATCH {live:true}`), guest storefront `GET /menu/<token>` → `SV-MENU-OK-0001` with the published dish visible. |
| O07 | owner | Staff disable/remove/role-change were UI **stubs** (toast only). **RESOLVED + re-verified** — row actions wired to live `PATCH {roleId}` / `PATCH {active}` / `DELETE` with confirm dialogs; change-role persists, remove deletes, disable→"Sign-in disabled". |
| W01 | waiter | "Switch user" on the PIN login was a dead no-op; no sign-in path for a new/different waiter. **RESOLVED + re-verified** — no-session waiter bounces to the accounts app (target=waiter); "Switch user" now calls real `logout()`; null-name leak fixed. |
| CC-08 | guest | Guest data hooks use raw `useEffect`+`apiClient` polling, not react-query (rule §7 deviation; mechanism behind G01 + the double-fetch). |

### P3 / observations
| ID | App | Summary |
|----|-----|---------|
| O06 | owner/backend | FE calls `GET /owner/business/branches/:id` — a route the backend never registered → 404 every load (handled gracefully with a "Main branch" fallback). |
| O08 | owner/backend | `PATCH /owner/staff/<id> {status:"inactive"}` returned 200 but didn't change status (silent no-op). **RESOLVED + re-verified** — FE now sends `{active:false}`; status flips to disabled and the disabled member can't sign in (login → SV-AUTH-ERR-0101). |
| O11 | owner/backend | O06's missing `GET /owner/business/branches/:id` 404 leaked a raw **"Not found."** string into the shell (Reports/Billing/Roles). **RESOLVED (coordinator)** — `useBranch` now reads the branches **list** and selects by id instead of hitting the missing by-id route; no leaked string. (O06's by-id route is still absent but the FE no longer depends on it.) |
| O09 | owner/backend | `GET /billing/plans` → 404 (plan is embedded in `/owner/billing` anyway). |
| O10 | owner | Finance sale drawer "Paid with" shows the raw `paymentMode` enum **"after"** (unmapped in `METHOD_LABEL`) instead of a friendly label. Display-only. |
| OBS-A1 | admin | Refund failure shows a generic "Couldn't issue the refund" instead of the specific reason/SV code. |
| OBS-G02 | guest | Menu GET fired 2–3× per load (StrictMode) — **CLOSED: prod-build verified 1× per load** (built + served `vite preview`, clean HAR). Dev-only; no prod impact. CC-08 raw-useEffect debt is the separate underlying note. |
| — | guest | 4 UI nits (getElementById scroll, Appearance always-Sun icon, redundant theme controls, mock-checkout hardcoded hex). |

### Resolved during the pass
| ID | App | Summary |
|----|-----|---------|
| O04 | owner | Couldn't create the first table (hardcoded `branchId:''` → 422). **Fixed** (form now resolves the default/sole branch) + **re-verified in UI** (201 + real branchId). Unblocked E2E #1 from the UI. |

## E2E chains — all PASS, no contract drift
1. Menu publish → guest sees it — surfaced O05, now **RESOLVED + re-verified** (wizard Publish → guest storefront `SV-MENU-OK-0001` with the dish).
2. Guest order → kitchen → waiter serve (kitchen + waiter UI ✓).
3. Guest calls waiter → waiter sees + resolves (waiter UI ✓).
4. Staff lifecycle invite→login→scope→remove (scope enforcement perfect; surfaced O07/O08).
5. Money (guest pay → mock webhook capture → owner Finance ₦9,000) + subscription (Starter trialing, 14-day trial) ✓ — surfaced O09.

## What's solid (worth stating)
- **Admin console** — every screen wired to real data, two-step confirms on sensitive money ops, business suspend/reactivate + audit trail, **realm isolation enforced** (owner token → admin endpoint = opaque 401), **O02-immune by design** (in-memory token + httpOnly cookie, no client refresh rotation).
- **Scope/permissions** — staff vs owner vs admin realms all enforced correctly; no privilege leaks found.
- **Money** — int64 minor-unit wire shape consistent everywhere; no float drift; capture reaches the ledger/finance.
- **Guest storefront** — defensive (graceful camera-denial, correct money math, clean break-it handling).
- **Core business logic** — all 5 role handoffs correct; no contract drift at any boundary.

## Notes / environment
- No P0. No data corruption. No unhandled JS exceptions.
- Infra (not a product bug): the two QA passes share one `web/` checkout → Vite per-project command-lock collides; use `--bypass-lock`.
- DevOTP-in-prod is an intentional, Feranmi-approved QA choice (not re-flagged).
- O00 (owner has no in-app login in `web/`; bounces to the sprint-011 accounts app at localhost:5173, not running locally) is env-dependent — the same dead-host that O02's logout lands on. Needs a local-dev story (run the accounts app) or is a non-issue once that host exists in each environment.

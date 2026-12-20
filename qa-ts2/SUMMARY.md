# QA ts2 — Pass Summary (empty-DB / from-zero)

**Pass:** `tech support 2 [739fa2]` — one of two independent parallel QA passes. This pass's specialty: **from-zero journeys** against a genuinely empty backend (0 businesses at start).
**Date:** 2026-12-20
**Target:** `web/` monorepo (5 apps) against the live local API **http://localhost:8091** (isolated: DB `servd_qa2`, Mongo `servd_qa2`, Redis db1). OTP `000000` in dev.
**Method:** persona-MAX (`qa-frontend.md`) — Mode 1 (real browser via agent-browser) + Mode 2 (source + backend-route audit). All wiring HAR-verified against :8091.
**Scope:** 5 per-app passes + 5 cross-role E2E business journeys. Report-only (fixed nothing).

## Reports in this folder
- `guest-execution-report.md` — guest storefront (26 PASS / 1 FAIL / 1 SKIP)
- `owner-execution-report.md` — owner console (1 P1, 2 P2, 1 P3, 1 resolved)
- `kitchen-execution-report.md` — kitchen board (4 PASS / 1 FAIL / 2 BLOCKED)
- `waiter-execution-report.md` — waiter (11 PASS / 2 FAIL)
- `admin-execution-report.md` — admin console (18 PASS / 0 FAIL — strongest app)
- `e2e-execution-report.md` — the 5 cross-role chains (all PASS)
- test plans: `guest-test-plan.md`, `owner-test-plan.md`
- screenshots: `screenshots/{guest,owner,kitchen,waiter,admin}/`

## Headline
The build quality is high. **One P1** (O02 — shared reload-logout) is the single thing that must be fixed before launch; it's an auth-resilience bug in the shared `@servd/api` AuthProvider that logs owner/kitchen/waiter out on every reload. **4 fix attempts over this pass did not close it** (ref-latch → module-latch → retry-on-stale → globalThis-shared-state); I recommend the durable httpOnly-cookie model (the admin app uses it and is verified immune). All 5 cross-role business journeys work end-to-end with **no contract drift**. The admin console is production-shaped.

## Bug ledger

### P1 (launch blocker)
| ID | App(s) | Summary | Status |
|----|--------|---------|--------|
| **O02** | owner, kitchen, waiter | Reload logs the user out (StrictMode double-mount races the rotating refresh token → refresh with a consumed token → logout → owner/kitchen bounce to the dead localhost:5173 accounts host; waiter lands on its PIN lock). Kitchen's board is additionally left read-only/empty because the same churn starves the tickets/orders queries. | **OPEN** — recommend httpOnly-cookie model (admin is immune) |

### P2
| ID | App | Summary |
|----|-----|---------|
| G01 | guest | Invalid/expired/paused table code shows a "connection" error, not "Table not found" (FE only maps 404; backend returns 403 SV-MENU-ERR-0005 for bad guest tokens). Dead-end "Try again". |
| O01 | owner | Dashboard **and** Finance render fabricated best-seller / prep metrics as real on a 0-order business. |
| O05 | owner | "Publish" to a menu produces a **draft** (`live:false`); guests can't see it until separately made live. |
| O07 | owner | Staff disable/remove/role-change are UI **stubs** (toast only) though the backend now supports `DELETE /owner/staff/<id>`. Owner can't revoke staff from the product. |
| W01 | waiter | "Switch user" on the PIN login is a dead no-op; no sign-in path for a new/different waiter (acute for from-zero). |
| CC-08 | guest | Guest data hooks use raw `useEffect`+`apiClient` polling, not react-query (rule §7 deviation; mechanism behind G01 + the double-fetch). |

### P3 / observations
| ID | App | Summary |
|----|-----|---------|
| O06 | owner/backend | FE calls `GET /owner/business/branches/:id` — a route the backend never registered → 404 every load (handled gracefully with a "Main branch" fallback). |
| O08 | owner/backend | `PATCH /owner/staff/<id> {status:"inactive"}` returns 200 "updated" but doesn't change status (silent no-op). |
| O09 | owner/backend | `GET /billing/plans` → 404 (plan is embedded in `/owner/billing` anyway). |
| OBS-A1 | admin | Refund failure shows a generic "Couldn't issue the refund" instead of the specific reason/SV code. |
| OBS-G02 | guest | Menu GET fires 2–3× per load (StrictMode; verify on prod build). |
| — | guest | 4 UI nits (getElementById scroll, Appearance always-Sun icon, redundant theme controls, mock-checkout hardcoded hex). |

### Resolved during the pass
| ID | App | Summary |
|----|-----|---------|
| O04 | owner | Couldn't create the first table (hardcoded `branchId:''` → 422). **Fixed** (form now resolves the default/sole branch) + **re-verified in UI** (201 + real branchId). Unblocked E2E #1 from the UI. |

## E2E chains — all PASS, no contract drift
1. Menu publish → guest sees it (guest UI ✓) — surfaced O05.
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

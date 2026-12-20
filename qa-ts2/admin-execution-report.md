# QA Execution Report — Admin console (`apps/admin`)

**Date:** 2026-12-20
**Pass:** QA ts2 (`tech support 2 [739fa2]`) — the **empty-DB / from-zero** pass
**Build:** `web/` monorepo, admin app on Vite 8 (`--bypass-lock`, port 5277), served `VITE_USE_MOCK=false VITE_API_BASE_URL=http://localhost:8091`
**App:** http://localhost:5277 · **API:** http://localhost:8091 (real Go backend, DB `servd_qa2`)
**Auth:** admin has its **own OTP realm** (`aud:admin`, separate from owner/staff) — `POST /admin/auth/login` → `POST /admin/auth/verify` → httpOnly session cookie + in-memory token. Operator: **qa-admin@servd.test** (super_admin), OTP `000000` (seeded by the coordinator). **Login driven entirely through the browser.**
**Screenshots:** `web/qa-ts2/screenshots/admin/`
**Method:** persona-MAX — Mode 1 (agent-browser, real browser) + Mode 2 (source audit). All flows driven in the browser; API used only for realm-enforcement checks. Every admin GET verified 200 in HAR.

---

## Summary

| Area | Pass | Fail | Skip | Blocked |
|------|------|------|------|---------|
| Auth (login/verify/realm) (A-L) | 4 | 0 | 0 | 0 |
| Dashboard (A-D) | 1 | 0 | 0 | 0 |
| Businesses + lifecycle (A-B) | 5 | 0 | 0 | 0 |
| Operators / Codes / Audit (A-O) | 3 | 0 | 0 | 0 |
| Money ops (sensitive) (A-M) | 2 | 0 | 0 | 0 |
| Config / Providers (A-C) | 2 | 0 | 0 | 0 |
| Reload / resilience (A-R) | 1 | 0 | 0 | 0 |

**Total: 18 PASS / 0 FAIL.** Findings: **1×P3** (generic refund error message) + 2 positive architecture notes. **No P0/P1/P2.** No crashes, no blank screens, no failed calls, no unhandled exceptions anywhere.

**Headline:** the admin console is the **strongest** of the five apps. Every screen is fully wired to `:8091` and renders real platform data, the sensitive money ops have proper two-step confirms and "Sensitive" labelling, the business suspend/reactivate lifecycle works and is captured in the audit log, and — crucially — **admin is genuinely exempt from O02**: its httpOnly-cookie session survives reload cleanly (two `/admin/me` calls, both 200, no refresh-rotation race, no logout). Realm isolation is enforced (an owner token is rejected from admin endpoints with the same opaque 401 as no token). The only nit is that the refund error is generic.

---

## Pre-flight / auth contract (verified live)
- `POST /admin/auth/login {email}` → **200 `SV-ADMIN-OK-0001`** "If that email is an operator, a code is on its way." (good anti-enumeration — doesn't confirm the email exists).
- `POST /admin/auth/verify {email, code:"000000"}` → **200 `SV-ADMIN-OK-0002`** "Signed in." → `{token, expiresAt, admin}`. JWT decodes to `aud:admin`, `rid:super_admin`, perms `admin:config/providers/businesses/users/money/dashboards/call-reasons`.
- Token held **in-memory only** (`token-store.ts:18` `let adminToken`); NOT in localStorage. Session persists across reload via an **httpOnly cookie** (`api-client.ts:107` `credentials:'include'`) + `/admin/me` rehydration. No refresh token → admin is structurally immune to the owner/kitchen/waiter O02 refresh-rotation bug.

## A-L — Auth

| ID | Result | Notes |
|----|--------|-------|
| A-L1 | **PASS** | Login screen: "Servd Admin / Sign in to the platform operator console / Work email / Send code (disabled until filled) / Access is limited to Servd staff." `A-01-login.png` |
| A-L2 | **PASS** | Email → "Send code" → `POST /admin/auth/login` 200 → `/admin/verify` 6-digit OTP input. `A-02-verify.png` |
| A-L3 | **PASS** | OTP `000000` → `POST /admin/auth/verify` 200 → `/admin/dashboard`. Auto-submits on the 6th digit. `A-03-dashboard.png` |
| A-L4 | **PASS (security)** | **Realm isolation enforced:** an `aud:owner` token on `GET /admin/ops/dashboard` → **401 `SV-AUTH-ERR-0001`**, identical to no-token → **401** (doesn't leak endpoint existence or valid-but-wrong-audience). No cross-realm escalation. |

## A-D — Dashboard

| ID | Result | Notes |
|----|--------|-------|
| A-D1 | **PASS** | `GET /admin/ops/dashboard` 200. Real platform data: Total businesses 5 (5 active/0 suspended), Active subs 0 / 5 trialing / 0 past-due, Payouts 0. Bar chart + subscription-health panels render. The empty-DB shape is correct (from-zero: all trialing, no active subs). `A-03-dashboard.png` |

## A-B — Businesses + lifecycle

| ID | Result | Notes |
|----|--------|-------|
| A-B1 | **PASS** | `GET /admin/businesses?page=1&size=10` 200 — paginated table, status filters (All/Active/Suspended), cols Business/Status/Plan/Subscription/Created. Shows all 5 tenants. `A-04-businesses.png` |
| A-B2 | **PASS** | Business detail `GET /admin/businesses/<id>` 200 — Profile (Currency NGN, Timezone Africa/Lagos), Plan & subscription (Starter, Trialing, Monthly, **Trial ends 3 Jan 2027** = correct 14-day trial from 20 Dec). `A-05-business-detail.png` |
| A-B3 | **PASS** | Suspend → confirm dialog "Suspend <name>?" with **required Reason** (confirm disabled until filled) + Cancel — good gate. `A-06-suspend-dialog.png` |
| A-B4 | **PASS** | Confirm → `POST /admin/businesses/<id>/suspend` 200 → status **Suspended**, button → **Reactivate**. `A-07-suspended.png` |
| A-B5 | **PASS** | Reactivate → confirm → `POST /admin/businesses/<id>/reactivate` 200 → status **Active**. (Tested on the disposable "Reload Test" tenant; left Active as found.) `A-08-reactivated.png` |

## A-O — Operators / Codes / Audit

| ID | Result | Notes |
|----|--------|-------|
| A-O1 | **PASS** | Operators `GET /admin/operators` 200 — "Invite operator" + table; shows "QA Admin · qa-admin@servd.test · Super admin · Active". `A-09-operators.png` |
| A-O2 | **PASS** | Codes registry `GET /admin/codes` 200 — the live SV-code catalog (Code/Severity/HTTP/Message), e.g. `SV-AUTHZ-ERR-0009 forbidden 403`, `SV-ORD-OK-0001 ok 201`. `A-10-codes.png` |
| A-O3 | **PASS** | Audit log `GET /admin/audit?limit=50` 200 — action filter + table; **my suspend+reactivate actions appear** ("12:16 · business_reactivated · actor=my admin uid"). Live audit trail works. `A-11-audit.png` |

## A-M — Money ops (sensitive)

| ID | Result | Notes |
|----|--------|-------|
| A-M1 | **PASS** | Money ops screen: "Issue a refund" + "Retry a payout", both tagged **Sensitive** with warning "These actions move real money… may be irreversible." Good safety copy. `A-12-money.png` |
| A-M2 | **PASS (+1 P3 nit)** | **Break-it:** refund against a nonexistent payment (bogus businessId + paymentId + ₦5,000). Two-step confirm (Review → "Confirm refund" showing a plain-language summary "Refund ₦5,000 on payment … may be irreversible") → `POST /admin/money/refund` → **400** → UI shows **"Couldn't issue the refund"**, dialog stays open, no crash, no raw JSON/trace leaked. Handled gracefully. Nit: the message is generic (doesn't say *why* — not found vs already refunded vs amount). `A-16-refund-form.png`, `A-17-refund-error.png` |

## A-C — Config / Providers

| ID | Result | Notes |
|----|--------|-------|
| A-C1 | **PASS** | Platform config `GET /admin/config` 200 — `platform.fee_bps`, `signups_open`, `ai_snap_enabled`, `maintenance_banner`, each with Save. `A-13-config.png` |
| A-C2 | **PASS** | Providers `GET /admin/providers` 200 — runtime provider switching: Payment=mock (1), OTP=email (2: email/mock), Email=resend. "A switch takes effect for every business." Matches backend runtime-provider-switch design. `A-14-providers.png` |

## A-R — Reload / resilience

| ID | Result | Notes |
|----|--------|-------|
| A-R1 | **PASS (contrast to O02)** | Reload `/admin/settings/providers` → **stays on page, stays logged in**. Two `GET /admin/me` (StrictMode double) **both 200** — no refresh-rotation, no logout, no dead-host bounce. Admin's cookie session is reload-safe. This is the correct behavior the owner/kitchen/waiter shared `AuthProvider` fails to achieve (O02). `A-15-reload.png` |

---

## Cross-cutting audit (Mode 2 — source)

| ID | File | Finding | Severity |
|----|------|---------|----------|
| CC-A1 | `apps/admin/src/api/endpoints.ts` | Admin has its own EP file (`/admin/*`), correctly excluded from the shared `@servd/api` EP. Clean separation. ✓ | — |
| CC-A2 | `packages/api/src/services/token-store.ts:18,43-51` | Admin token in-memory only + httpOnly cookie for persistence — a **better** session model than owner's localStorage refresh token, and the reason admin dodges O02. Positive note. | — |
| CC-A3 | `features/**` | Tailwind utilities in screens: none observed ✓ | — |
| CC-A4 | money-ops refund error path | Generic "Couldn't issue the refund" instead of surfacing the backend's specific reason/SV code on a 400. For a sensitive money op, the operator benefits from knowing *why* (payment not found / already refunded / amount exceeds). | P3 |

---

## New Bugs Found

### OBS-A1 — Refund failure message is generic (P3)
On a failed refund (`POST /admin/money/refund` 400), the UI shows only "Couldn't issue the refund." The backend returns a specific code; surfacing it (or a mapped human reason) would help the operator distinguish "payment not found" from "already refunded" or "amount exceeds captured." Low severity — the failure is handled safely (no crash, dialog stays open, no raw data leaked) — but a sensitive op warrants a specific reason. `A-17-refund-error.png`.

---

## Positive findings worth flagging up
- **Admin is O02-exempt by design** (in-memory token + httpOnly cookie, no refresh rotation) — reload-safe. If the owner/kitchen/waiter auth were reworked toward this model, O02 would be structurally impossible there too.
- **Realm isolation holds** — owner token rejected from admin endpoints with an opaque 401 (no leak).
- **Sensitive ops are well-guarded** — two-step confirm, "Sensitive" labels, plain-language irreversibility warning, required reason on suspend.
- **Audit trail is live** and captures operator actions with actor + business + timestamp.

## Priority fix list
1. **OBS-A1 (P3)** — surface the specific refund-failure reason. Post-MVP polish; the current behavior is safe.

Nothing blocks admin launch from this pass. The admin console is production-shaped.

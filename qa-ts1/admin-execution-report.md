# QA Execution Report — Admin console (TS1 pass)

**Date:** 2026-12-20
**Tester:** TS1 [eebbc5]
**Env:** admin dev :5177 (`VITE_USE_MOCK=false`, API→:8090), seeded `servd_dev`
**Auth:** **full in-app E2E login** — operator `qa-admin@servd.test` + OTP `000000` (seeded super_admin, provided by coordinator). No session injection needed.
**Screenshots:** `web/qa-ts1/screenshots/admin/`
**Note:** Admin is a **separate realm** (own aud:admin, no shared-refresh) → **exempt from O02**. This is the first full pass on admin (TS2 had not reached it).

---

## Summary

| Area | Passed | Failed | Notes |
|------|--------|--------|-------|
| Login E2E (login → OTP → console) | 3 | 0 | Full journey, all green. |
| Dashboard | 1 | 0 | Real platform KPIs. |
| Businesses (list/filter/search/empty/break-it) | 6 | 0 | Server-side, robust. |

**Total so far: 10 PASS / 0 FAIL.** Admin is the healthiest app tested.

---

## Login — `/admin/login` → `/admin/verify` → `/admin/dashboard`

| ID | Result | Notes |
|----|--------|-------|
| AD1-01 | **PASS** | Login screen: "Servd Admin / Sign in to the platform operator console / Work email / Access is limited to Servd staff." |
| AD1-02 | **PASS** | "Send code" correctly **disabled** until email entered. |
| AD1-03 | **PASS** | Enter `qa-admin@servd.test` → Send code → `POST /admin/auth/login` → **200** → advance to `/admin/verify`. |
| AD1-04 | **PASS** | Verify screen: "We sent a 6-digit code to qa-admin@servd.test", **resend cooldown timer** ("Resend in 0:27"), 6-box OTP input (`inputmode=numeric`, maxlen 1 each). |
| AD1-05 | **PASS** | Enter `000000` → auto-submits on 6th digit → `POST /admin/auth/verify` → **200** → lands `/admin/dashboard`. |

Screenshots: `login-initial.png`, `verify-screen.png`, `dashboard.png`.

---

## Dashboard — `/admin/dashboard`

| ID | Result | Notes |
|----|--------|-------|
| AD2-01 | **PASS** | Platform overview with REAL data: "Total businesses **225** (225 active · 0 suspended), Active subscriptions 0 / 225 trialing, Past-due 0, Payouts in flight 0." Nav: Dashboard / Businesses / Money ops / Codes / Audit log / Operators / Platform config / Providers / Ops dashboard. |

---

## Businesses — `/admin/businesses`

| ID | Result | Notes |
|----|--------|-------|
| AD3-01 | **PASS** | List renders (Business / Status / Plan / Subscription / Created), newest first, with All/Active/Suspended tabs. Server-side paginated (`?page=1&size=10`). |
| AD3-02 | **PASS** | "Suspended" tab → server filter `?status=suspended` → clean **empty state**: "No businesses match / Try a different search or status filter." (0 suspended handled gracefully.) |
| AD3-03 | **PASS** | Search "TS1 Zero" → `GET /admin/businesses?search=TS1+Zero` → 200 → **1 match**. Server-side search. |
| AD3-04 | **PASS (break-it)** | Search emoji `🔥😀💀` → empty-state, no crash. |
| AD3-05 | **PASS (break-it)** | Search path-traversal `../../etc/passwd` → empty-state, no crash. |
| AD3-06 | **PASS (break-it)** | Search SQLi `'; DROP TABLE businesses;--` → empty-state, no crash, nothing dropped (parameterized). |

Screenshots: `businesses-list.png`, `businesses-suspended-empty.png`.

---

## Cross-cutting (Mode 2 — source)
- 0 Tailwind-in-screens · 0 lucide · 0 console.log · 0 raw DOM.
- 1 `useMutation` without inline `onError` (`auth/api/use-auth.ts`) → handled at the login screen (`login-screen.tsx:39-41` renders `login.error.message`). Not a bug.

---

## Pending (admin)
- Business detail → **suspend / reactivate** (high-stakes state mutation + confirm modal + audit entry).
- Money ops (refund / payout-retry — financial, careful), Codes, Audit log, Operators (create/edit — role-gated), Platform config / Providers (the runtime provider-switch).
- Rate-limit note: coordinator raised admin limits to 5000/10m (needs next restart to fully apply) and can clear `rl:*` if I hit 429.

---

## Deep-admin pass (2026-12-20, live) — suspend/reactivate + audit (trust & safety core)

Full in-app E2E (operator `qa-admin@servd.test`, OTP 000000 auto-submits on 6th digit → `/admin/dashboard`).

| # | Case | Result | Detail |
|---|------|--------|--------|
| AD2-01 | Business search + open | PASS | Search "TS1 Owner Rig" → row (Active/Starter/Trialing) → opens `/admin/businesses/:id` with Profile + Plan & subscription (trial ends 3 Jan 2027). |
| AD2-02 | Suspend — confirm modal + reason | PASS | "Suspend" → modal "Suspend TS1 Owner Rig?" with a **reason input** (required for audit) + Cancel/"Suspend business". Good dangerous-action guard. |
| AD2-03 | Suspend executes | PASS | reason "QA test suspend — TS1 lifecycle check" → `POST /admin/businesses/:id/suspend` **200** → status Active→**Suspended**, button→Reactivate. DB confirms `status=suspended`. |
| AD2-04 | Reactivate — confirm + execute | PASS | "Reactivate" → "Reactivate TS1 Owner Rig?" modal → `POST .../reactivate` **200** → DB back to `status=active`, `suspended_reason` cleared. **Clean state restored (no dangling QA suspension).** |
| AD2-05 | Audit trail | PASS | `/admin/audit` shows both actions **with my exact reason text** ("QA test suspend — TS1 lifecycle check") — suspended + reactivated entries captured. Compliance-grade audit. |

### AD2-F1 (P2) — Suspend modal OVERSTATES what suspension enforces
The suspend confirm modal says *"Suspending **stops the business from taking orders** and processing…"*. Verified against live backend + code: **suspension does NOT stop order-taking**. A suspended business:
- still serves its **guest menu** (`GET /menu/:token` → 200), and
- still **accepts guest orders** (`POST /orders/:token` → **201 "Order placed."**).

By design, the suspension gate (`newSuspensionGate` / `requireActiveBusiness`, [server.go:363-370](../backend/internal/server/server.go#L363-L370)) is wired **only** onto the **money-moving + payout routes** (`payment.routes.go:107-108`, `payout.routes.go`), returning `SV-AUTHZ-ERR-0009`; plus suspend revokes the tenant's **refresh** sessions (access tokens ≤15m still validate; staff can re-login via OTP). There is **no** suspension gate on the guest menu/order paths (grep of order+menu modules finds none).

So suspension correctly blocks **money movement** but the modal copy claims it halts **order-taking**, which it doesn't. For a trust-and-safety operator suspending a business for fraud/chargebacks, that gap in expectation matters. **Fix options:** (a) correct the modal copy to say suspension stops *payments/payouts* (not orders), or (b) actually gate order placement for suspended businesses. Product decision — flagged, not fixed.

Screenshot: screenshots/admin/audit-log.png.

## Deep-admin — Provider switch (global, high-stakes) — GREEN

| # | Case | Result | Detail |
|---|------|--------|--------|
| AD2-06 | Providers screen | PASS | `/admin/settings/providers` → `GET /admin/providers` 200. Lists each capability + active impl + alternatives: Payment=mock (mock/paystack), Otp=email (email/mock), Email=resend, Ai=mock, Storage=mock, Vision=mock. Correct warning: "Provider selection is global — one active implementation per capability, platform-wide. A switch takes effect for every business." |
| AD2-07 | Switch confirm modal | PASS | Changing the Payment `<select>` mock→paystack opens "Switch payment provider? / This makes "paystack" the active payment provider for **every business on the platform, effective immediately.** / Cancel / Switch to paystack". Strong platform-wide warning. |
| AD2-08 | Switch executes | PASS | Confirm → `PUT /admin/providers` **200** → Payment active = paystack. |
| AD2-09 | Reversible + state restored | PASS | Switched back mock → confirm → `PUT /admin/providers` 200. **Verified in DB `config_entries`: `provider.payment = "mock"`** — platform default restored, no lingering QA change. |

Screenshot: screenshots/admin/providers.png.

## Deep-admin — Operators (invite + role + deactivate) — GREEN

| # | Case | Result | Detail |
|---|------|--------|--------|
| AD2-10 | Operators list | PASS | `/admin/operators` lists operators w/ Role/Status/Last-seen (E2E Super Admin, E2E Support=Finance ops, E2E Read Only, Servd Admin=Super admin). Invite button + per-row ⋮. |
| AD2-11 | Invite operator | PASS | "Invite operator" → dialog (email + name + role select: Super admin/Support/Finance ops/Read only). Filled a **Read only** QA operator → "Send invite" → `POST /admin/operators` **201** → appears in list "TS1 QA ReadOnly · Read only · Active · Never". Role assignment correct. |
| AD2-12 | Deactivate operator (+ cleanup) | PASS | Row ⋮ → Change role / Deactivate. Deactivate → `PATCH /admin/operators/:id` **200** → status Active→**Inactive**. (Used to clean up the QA operator — it can no longer sign in.) |
| AD2-F2 (P3) | Deactivate has NO confirm | NIT | Deactivate fires immediately with no confirm modal, unlike suspend-business / provider-switch which are confirm-gated. Lower-stakes action so arguably fine, but inconsistent. |

**Cleanup note:** left operator `ts1-qa-readonly@servd.test` (id 30ecabd5…) **Inactive** in servd_dev — harmless (read-only, never logged in, deactivated), consistent with existing `*-e2e@servd.africa` test operators. Remove from DB if you want it fully gone.

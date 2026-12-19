# ADMIN-GAPS.md — backend gaps & faked placeholders (admin console)

What the `apps/admin` build found when wiring every screen to the live backend
(`backend/internal/modules/admin/*` + `platform/auth/perms.go`, re-read 2026-12-19). Same spirit as
the owner app's gap log. Each gap is **flagged, not invented** — where an endpoint is missing, the
screen is omitted or the data is clearly marked, never faked into looking real.

---

## GAP-ADMIN-01 — `admin:call-reasons` perm exists, no route mounted

- **What:** `platform/auth/perms.go` defines `AdminPermCallReasons = "admin:call-reasons"` and the
  super_admin + support roles hold it, but **no `GET/PUT /admin/call-reasons` route is registered**
  in `admin.routes.go` (verified against the live route table).
- **Decision:** per the RFC note, **do not invent the endpoint.** No "Call reasons" screen is built,
  and the perm is simply absent from the nav (nothing to gate to). When the backend mounts the route,
  add `EP_ADMIN.CALL_REASONS`, a `features/call-reasons/` screen, and a nav entry gated on
  `ADMIN_PERM.CALL_REASONS` — the plumbing (perm constant, role map in the mock) is already in place.
- **Impact:** none today — the perm is dormant platform-wide.

---

## GAP-ADMIN-02 — no admin "payments" or "payouts" LIST endpoint

- **What:** money ops (`POST /admin/money/refund`, `POST /admin/money/payout-retry`) are **by-reference
  actions** — they take a `businessId` + `paymentId`/`payoutId`. There is no `GET /admin/payments` or
  `GET /admin/payouts` to browse and pick from.
- **Decision:** the Money ops screen is an **action console** (enter the references, confirm the money
  movement) rather than a list→drill-in flow. This matches the backend surface exactly; no list is
  faked. If a list endpoint lands later, the refund/retry modals can be reached from a row instead.
- **Impact:** operators paste the payment/payout id (e.g. from the audit log or a support ticket)
  rather than picking it from a table.

---

## GAP-ADMIN-03 — audit log is a limited list, not paginated

- **What:** `GET /admin/audit` takes `?limit=` (+ optional `businessId`/`action`), returning
  `AuditView[]` — **no page/size/total** (confirmed in `admin.controller.go` + `admin.types.go`).
- **Decision:** the Audit screen shows the most recent `limit=50` with action + business filters, and
  **no Pagination control** (there's nothing to page). Not a defect — it mirrors the contract.
- **Impact:** deep history beyond the limit isn't reachable from the UI yet.

---

## GAP-ADMIN-04 — no Figma design for the admin console

- **What:** the Figma file (`dsroCp3uKgv0ksHAbiB2en`) has **no admin frames** (confirmed during the
  sprint-006 annotation pass of the frontend).
- **Decision:** every admin screen is built in the **owner app's visual language** — same AppShell
  (sidebar), StatCard, DataTable, Tabs, Badge, Modal/ConfirmDialog, token system — so it reads as one
  product with owner. Screens carry `@figma-status no-design` in their doc-comment rather than a node
  id. No new look was invented.
- **Impact:** when admin designs land in Figma, reconcile each screen and replace `no-design` with the
  real node id (and run the sprint-006 annotation vocabulary over them).

---

## Faked / placeholder data (mock mode only)

None that misrepresent a real endpoint. All `USE_MOCK` fixtures (`apps/admin/src/api/mocks.ts`) return
the **real response envelope** with realistic data and mirror the backend wire shapes + the real
role→perm map (`perms.go`) and real `SV-…` code identities. When `VITE_USE_MOCK=false`, every screen
talks to the live backend with no code change.

- The mock `POST /admin/auth/verify` accepts any 6-digit code (dev OTP convention). The live backend
  enforces the real OTP — this is a mock-only convenience, not a UI assumption.

---

## Real-API end-to-end test (2026-12-19, `VITE_USE_MOCK=false` → live backend on :8090)

Every screen + action driven through the browser against the running backend (Postgres `servd_dev`,
214 real businesses/subscriptions). All green unless noted.

**Verified end-to-end (UI → live API → DB):**
- Auth: `POST /admin/auth/login` (OTP issued to Redis `otp:code:admin:<id>`) → `/admin/verify` →
  `POST /admin/auth/verify` → real `aud:admin` token, land on dashboard. Sign-out clears the token;
  a protected route then redirects to `/admin/login` (RequireAuth). No-/garbage-token → `SV-AUTH-ERR-0001`.
- Dashboard: real aggregates (214 total / 214 trialing / 0 suspended), bar + donut.
- Businesses: list (`?page&size`), live search (`?search=`), status filter, detail-by-id (full shape:
  type/timezone/subscriptionCycle/currentPeriodEnd/trialEndsAt), **suspend** (reason required) +
  **reactivate** round-trip (`SV-ADMIN-OK-0022/0023`).
- Money ops: refund + payout-retry modals (by-reference, two-step "Review"); endpoints validate the
  body and handle not-found (`SV-ADMIN-ERR-0040`). Not submitted against a real payment — the DB has
  no captured payments/payouts to refund, and a real money move needs a real reference.
- Codes: full 323-code registry, client search, trace-by-code detail.
- Audit: live-growing trail — every write in this test appears with its details + actor.
- Operators: list, **invite** (`POST` → 201), **change role** (`PATCH` → 200, perms re-derived).
- Platform config: type-aware controls (number / Switch / text); flag toggle `PUT` → 200.
- Providers: all 5 real capabilities; switch shows a platform-wide confirm dialog before `PUT`
  (`SV-ADMIN-OK-0013`). Tolerates the real quirk that an active provider (`email`→`resend`) need not be
  in its own `available` list without crashing.

**Bug found and fixed:** `@servd/ui` `Modal`'s focus/scroll-lock `useEffect` depended on `onClose`,
which callers pass as an inline arrow (new identity every render). So every keystroke in a field inside
a modal re-ran the effect and stole focus back to the panel — **only the first character of any modal
input survived** (the suspend reason reached the backend as `"E"`). Fixed by reading `onClose` through
a ref and depending only on `[open]` (`packages/ui/src/components/modal/modal.tsx`). Affected every
modal with an input (suspend reason, refund form, invite operator, change role). Guarded by a new
regression test in `businesses.test.tsx` ("keeps the whole reason as it is typed") — proven to fail
without the fix.

**Environment requirement (not an app gap):** the backend gates CORS by `CORS_ALLOW_ORIGINS` (env,
fixed at boot — no live reload). To run the admin app in a browser against it, the app's dev origin
must be on that list. For this test the backend was restarted with
`CORS_ALLOW_ORIGINS=http://localhost:5173,http://localhost:5177` and the admin app served on :5177.
A browser POST to a non-allowed origin fails as `PreflightMissingAllowOriginHeader` with no app-level
error (the fetch rejects before any envelope). `curl` is unaffected (it ignores CORS).

**Test super_admin:** the running backend had an empty `ADMIN_BOOTSTRAP_EMAIL`, so `admin_users` was
empty and no one could sign in. Seeded `admin-e2e@servd.africa` (super_admin) directly — the same
upsert the backend's own `EnsureBootstrap` performs. Operators `support-e2e@` / `readonly-e2e@` were
created during the test and remain in `servd_dev`.

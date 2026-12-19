# RFC — Build the Servd Admin Console (end-to-end)

**Status:** Ready to implement · **Owner of this doc:** principal UI engineer (owner app) ·
**Implementer:** `figma annotation frontend plan` agent · **Date:** 2026-12-19

> **Written for:** the agent that will build `apps/admin` end to end — every API integration wired and
> every screen built. **No admin UI exists today** (the app is an empty shell). The mandate: build the
> whole console **out of the existing `@servd/ui` design system**, and when a genuinely new component is
> needed, **design it into `@servd/ui`** (not app-local, unless it's a one-off composition) so the system
> stays the single source of truth.

---

## 0. TL;DR / definition of done

Build `apps/admin` — the platform operator console (audience `aud:admin`, a **separate** auth realm
from owner/staff) — covering **every** admin backend endpoint with a real screen, wired through a new
`@servd/api` admin data layer, mocked for `USE_MOCK`, tested, and Figma-grade using existing components.

Done when:
1. Every endpoint in **§3** has a screen or action that calls it through the admin data layer.
2. All screens are built from `@servd/ui`; any new primitive/component is **added to `@servd/ui`** with
   its `.context.md` + `.story.tsx`, passing `pnpm servd ui check`.
3. `USE_MOCK` resolves every admin request from a fixture (self-registered), with realistic data.
4. Permission-gated nav + route guards: an operator only sees/opens what their `perms[]` allow.
5. The gate is green: `npx nx run-many -t typecheck,lint,build --projects=core,api,ui,admin --skip-nx-cache`
   plus `pnpm servd ui check`, plus unit tests for each feature area.
6. No Tailwind in `apps/admin/src/features/**` (the `no-tailwind-in-screens` rule). Build/extend a
   component instead. Inline `style={{}}` is allowed for truly dynamic values only.

---

## 1. Context & hard rules (read before writing code)

- **Monorepo:** pnpm + Nx. `apps/admin` exists as a shell (`src/app.tsx` renders a Button, empty
  `src/features/`). Packages: `@servd/core` (pure TS: `cn`, `formatMoney`, `formatMoneyWhole`, `ROUTES`,
  money/types/codes), `@servd/api` (apiClient + EP + react-query + auth + mock seam), `@servd/ui`
  (React + Tailwind v4 components), `@icons` (lucide-style aliases over `@remixicon/react`).
- **The gate (run before calling anything done):**
  `npx nx run-many -t typecheck,lint,build --projects=core,api,ui,admin --skip-nx-cache` and
  `pnpm servd ui check`.
- **Mock mode:** `VITE_USE_MOCK=true npx vite --port 5178` (admin). When `USE_MOCK` is on, **all**
  requests resolve from the mock registry (throws if no fixture). Fixtures self-register via
  `registerMock`/`registerMocks` keyed by `"METHOD path"` (patterns may use `:param`). The seam lives
  **inside `apiClient`** — simulate latency + the real response envelope.
- **Money:** `Money = { amount: number|string (MINOR units), currency, currencyCode }`. Use
  `formatMoney` in tables (kobo precision) and `formatMoneyWhole` for headline KPI tiles (drops kobo so
  big figures don't truncate — this was a real bug on the owner side).
- **No Tailwind in screens.** Compose `@servd/ui`. New shared need → add to `@servd/ui`. The shell file
  (`apps/admin/src/app/shell/*`) is NOT under `features/`, so Tailwind is allowed there (that's where
  layout padding lives — see §5).
- **`SpaceKey` for gap/pad:** 1,2,3,4,5,6,8,10,12,16 — **no 0, no 7.**
- **Never edit `/Users/feranmi/codebases/2027/frontend`** (read-only reference) and never touch the
  owner/kitchen/waiter/guest apps except to copy patterns.
- **Figma:** file key `dsroCp3uKgv0ksHAbiB2en`. There is **no admin design in Figma yet** — so design
  each screen from the existing owner screens' visual language (same AppShell, StatCard, DataTable,
  Tabs, Drawer, Badge patterns). Keep it consistent with owner; don't invent a new look. If you create
  a Figma frame for a new shared component, annotate it; otherwise match the owner app 1:1 in spirit.

---

## 2. The admin domain (what this console is)

The admin console is the **platform operator** surface — Servd staff, not restaurant owners. It is a
**separate audience** (`aud:admin`) with its own OTP login, its own permission namespace, and its own
endpoints under `/admin/*`. It never posts to the ledger directly; money actions go through narrow
backend seams. Operators have a **role** and a **`perms[]`** array; the UI gates nav + actions on perms.

**Permission namespace (gate the UI on these exact strings):**

| Perm | Covers |
|---|---|
| `admin:config` | runtime flags / fees |
| `admin:providers` | payment/payout provider switching |
| `admin:businesses` | list/view/suspend/reactivate restaurants |
| `admin:money` | refunds, payout retries |
| `admin:dashboards` | ops dashboard, trace-a-code, audit log |
| `admin:users` | manage operators (super_admin only in practice) |
| `admin:call-reasons` | manage platform call reasons (endpoint TBD; see §3 note) |

Roles seen on the wire: `super_admin` (has everything incl `admin:users`) and lesser operator roles.
Don't hardcode role→perm mapping in the UI — **read `me.perms`** and gate on that.

---

## 3. API surface — every endpoint, with its screen/action

Base: all paths are under `/admin` (the api-client composes base URL + `/api/v1` prefix). Public login
is unauthenticated; everything else requires the admin bearer token + the listed perm. **Put these in a
new `apps/admin`-local endpoints file** (`EP_ADMIN`) — the shared `@servd/api` `EP` deliberately
excludes `/admin/*` (see its comment). Mirror the `EP` style: static path = string, param path = fn.

### 3a. Auth (public) — no perm
- `POST /admin/auth/login` — body `{ email }` → starts OTP. **Login screen.**
- `POST /admin/auth/verify` — body `{ email, code }` → `SessionView { token, expiresAt, admin: AdminView }`.
  **OTP verify screen.** Store token in the admin auth store; decode audience must be `admin`.
- `GET /admin/me` → `AdminView` (id, email, name, role, perms[], active, createdAt, lastSeenAt). Fetch on
  boot; drives nav gating + the account menu. 401 → bounce to login.

### 3b. Config + flags — `admin:config`
- `GET /admin/config` → `FlagView[] { key, value, label }`. **Settings → Platform config** screen.
- `PUT /admin/config` — body `SetFlagReq { key, value }` → updates one flag. Inline edit per row
  (Input/Switch/Select depending on value shape) + save.

### 3c. Providers — `admin:providers`
- `GET /admin/providers` → `ProviderView[] { capability, active, available[] }`. **Settings → Providers.**
- `PUT /admin/providers` — body `SwitchProviderReq { capability, name }` → switch the active impl for a
  capability. Confirm dialog (this is platform-wide and sensitive).

### 3d. Businesses console — `admin:businesses`
- `GET /admin/businesses?…` (ListBusinessesQuery: page/size/status/search — confirm exact query params
  from `admin.types.go`) → `BusinessPage { items: BusinessRow[], total, page, size }`.
  **Businesses** list screen: DataTable + Pagination + status filter + search. Columns from `BusinessRow`
  (Name, Slug, Status, Plan, Subscription status, Created).
- `GET /admin/businesses/:id` → `BusinessDetailView`. **Business detail** screen/drawer (profile, plan,
  subscription, suspension state).
- `POST /admin/businesses/:id/suspend` — body `SuspendReq { reason }` → suspend. ConfirmDialog with a
  required reason (Textarea).
- `POST /admin/businesses/:id/reactivate` → reactivate. ConfirmDialog.

### 3e. Money ops — `admin:money`
- `POST /admin/money/refund` — body `AdminRefundReq { businessId, paymentId, amountMinor (0=full),
  currency, reason }` → issue a refund. **Refund** action (modal/drawer), reachable from a business or a
  payment. **This is a real money movement — ConfirmDialog stating amount + business + that it may be
  irreversible.** Never auto-confirm.
- `POST /admin/money/payout-retry` — body `AdminPayoutRetryReq { businessId, payoutId }` → retry a stuck
  payout. ConfirmDialog.

### 3f. Dashboards + trace-a-code + audit — `admin:dashboards`
- `GET /admin/ops/dashboard` → `DashboardView` (businessesTotal/Active/Suspended,
  subscriptionsTrialing/Active/PastDue, payoutsPending/Processing). **Ops dashboard** (home) — StatCards +
  maybe a Chart of the business/subscription split.
- `GET /admin/codes` → `CodeView[] { identity, messageKey, severity, httpStatus, message }`. **Codes
  registry** browser (searchable DataTable) — the `SV-…` code system.
- `GET /admin/codes/:code` → trace a single code (`CodeView`). **Trace-a-code** detail.
- `GET /admin/audit?…` (AuditQuery) → `AuditView[] { id, businessId, actorId, actorRole, action, details,
  where, at }`. **Audit log** screen (DataTable + filters; `details` is a JSON blob — render compactly,
  expandable).

### 3g. Operators — `admin:users` (super_admin)
- `GET /admin/operators` → `AdminView[]`. **Operators** list.
- `POST /admin/operators` — body `CreateAdminReq { email, name, role }` → invite operator (OTP-based, no
  password — leave verification to the operator). Modal.
- `PATCH /admin/operators/:id` — body `UpdateAdminReq { role?, active? }` → change role / deactivate.
  Inline or drawer.

> **Note on `admin:call-reasons`:** the perm exists; a matching route may not be mounted yet. If
> `GET/PUT /admin/call-reasons` is absent in `admin.routes.go` at build time, **flag it** (don't invent an
> endpoint) and omit the screen, or stub it mock-only behind the perm — your call, but record the gap in
> `apps/admin/ADMIN-GAPS.md`.

**Source of truth for exact request/response shapes:** `backend/internal/modules/admin/admin.types.go`
and `admin.routes.go`. Re-read them; don't trust this summary over the code if they differ.

---

## 4. Data layer (`@servd/api` + app-local)

Follow the owner app's pattern exactly (`apps/owner/src/features/*/api/use-*.ts` + the `@servd/api`
`apiClient`/`createQueryClient`/react-query wiring).

1. **Admin auth store + token:** admin uses a different token than owner. Add an admin auth seam in
   `@servd/api` (or reuse the existing token store keyed by audience). On `verify`, store the token;
   `apiClient` must send it as the bearer for `/admin/*`. `decodeAudience(token)` must be `admin`.
2. **`EP_ADMIN`** endpoints file in `apps/admin/src/api/endpoints.ts` (static=string, param=fn),
   mirroring §3. Never inline a path in a screen.
3. **react-query hooks** per feature: `apps/admin/src/features/<area>/api/use-*.ts` — `useQuery` for GETs,
   `useMutation` for writes, with optimistic updates + toast on success/failure where it reads well
   (follow owner's optimistic pattern). Invalidate the right query keys after a mutation.
4. **Mock fixtures:** `packages/api/src/mock/fixtures/admin-*.ts` (or app-local if the registry allows),
   self-registering via `registerMocks`, keyed `"GET /admin/businesses"` etc. Return the **real envelope**
   with realistic data: ~20–40 businesses across statuses, a dashboard with believable counts, a codes
   list (reuse real `SV-…` identities), an audit log, 2–3 operators, provider list with
   card/transfer/payout capabilities. Register them in `fixtures/index.ts` and install at admin startup.
5. **Loading/empty/error:** every screen handles `isLoading` (Spinner/Skeleton), empty (friendly empty
   state), and error (Banner). Match the owner app's treatment.

---

## 5. Shell, routing & layout (don't repeat the owner padding bug)

- **Shell:** build `apps/admin/src/app/shell/admin-shell.tsx` using `AppShell` (`nav:{kind:'sidebar'}`),
  with an admin `ShellNav` (restaurant switcher is N/A — show the operator + Servd mark instead), a top
  bar (page title + `CommandPalette` search, which supports owner/admin), and an account menu.
- **CRITICAL padding note (learned on owner):** `AppShell`'s content `<main>` has **zero padding**. Wrap
  the `<Outlet/>` in the shell with the content container so every screen gets inset — **fill the panel
  width, do NOT cap it**:
  ```tsx
  content={
    <div className="flex w-full flex-col px-[16px] pt-[20px] pb-[32px] md:px-[32px] md:pt-[24px] lg:px-[40px] lg:pt-[32px] lg:pb-[24px]">
      <Outlet />
    </div>
  }
  ```
  Do **not** add `max-w-[…]` + `mx-auto` — that centers and squashes wide screens (dashboard, tables),
  which is a complaint we already fixed on owner. Fill the width.
- **Routes:** add `ROUTES.ADMIN.*` to `@servd/core` `routes.ts` (there is no `ADMIN:` block yet — add one,
  same `absPath/relativePath` shape as `OWNER`). Suggested routes: `/admin/login`, `/admin/verify`,
  `/admin` (ops dashboard), `/admin/businesses`, `/admin/businesses/:id`, `/admin/money/refunds`
  (or action-only), `/admin/codes`, `/admin/codes/:code`, `/admin/audit`, `/admin/operators`,
  `/admin/settings/config`, `/admin/settings/providers`. Login/verify render **outside** the shell.
- **Route guards:** an auth guard (no admin token → `/admin/login`) and a **perm guard** per route
  (missing perm → hide from nav + show a "no access" state if deep-linked). Gate on `me.perms`.

---

## 6. Component reuse map (use these; build only the gaps)

Everything you need largely exists (audience already includes `admin` on most). Map:

- **Layout:** `AppShell`, `NavItem`, `Box/Stack/Row/Grid/Flex/Spacer/Center/Divider/Responsive`.
- **Data:** `DataTable` (+ `DataTableColumn`), `Pagination`, `StatCard`, `Chart`, `DeltaChip`, `Badge`,
  `Tabs`, `SegmentedControl`, `FilterButton`, `DateRangePicker`, `ListRow`, `Avatar`, `ProgressBar`.
- **Input:** `Input`, `Select`, `Textarea`, `Switch`, `Checkbox`, `Radio`, `FormField`, `Button`,
  `DropdownButton`, `LinkButton`, `OtpInput` (admin login), `ResendTimer`.
- **Overlay:** `Modal`, `Drawer`, `ConfirmDialog`, `Menu`, `Toast`/`Overlay`, `CommandPalette`, `Banner`.
- **Brand:** `ServdMark`, `Spinner`, `Skeleton`.

**Likely new component(s) to design INTO `@servd/ui`** (only if a screen truly needs it):
- A **JSON/details viewer** for the audit log `details` blob (compact key/value with expand) — if `ListRow`
  / a simple `<dl>`-style composition won't do, add a small `KeyValueList` or `JsonPeek` component.
- A **code/severity badge** mapping (`severity` → Badge variant) — probably just a Badge usage, not new.
Add any new component with `.context.md` (all required frontmatter — copy Button's as the gold standard)
and `.story.tsx`, export from `packages/ui/src/index.ts`, set audience to include `admin`, and green
`pnpm servd ui check`. **Prefer composition over new components**; only add when reuse genuinely can't
express it (the owner-side rule: when a screen needs a richer version of a shared component, make a
SEPARATE component rather than bloating the shared one's props).

---

## 7. Build order (suggested, each slice green before the next)

1. **Shell + routing + auth** (login → verify → `/admin/me` → guards + perm-gated nav). Mock the auth +
   `me` first; the whole app depends on it.
2. **Ops dashboard** (`/admin/ops/dashboard`) — StatCards + a split Chart. Establishes the visual language.
3. **Businesses** list + detail + suspend/reactivate (the biggest surface).
4. **Money ops** (refund + payout-retry) as guarded actions with ConfirmDialog.
5. **Dashboards extras:** codes registry + trace-a-code + audit log.
6. **Settings:** platform config + providers (with confirm on switch).
7. **Operators** (super_admin): list + invite + role/active edit.
8. Polish pass: loading/empty/error on every screen, keyboard + a11y (labels on tables/inputs), and a
   full Figma-spirit visual check against the owner app for consistency.

---

## 8. Testing & verification

- **Unit (vitest + testing-library):** one `*.test.tsx` per feature area rendering the screen in mock
  mode and asserting the key cells/labels/actions render, plus one mutation path (e.g. suspend → confirm →
  toast). Mirror `apps/owner/src/features/*/*.test.tsx`.
- **Gate:** `npx nx run-many -t typecheck,lint,build --projects=core,api,ui,admin --skip-nx-cache` +
  `pnpm servd ui check` must be green.
- **Manual screenshot pass:** run `VITE_USE_MOCK=true npx vite --port 5178` and screenshot each route at
  1440 and 1600 wide. Confirm **no content is squashed** and the panel fills width with correct inset
  padding (the owner complaint — don't repeat it).

---

## 9. Deliverables

1. `apps/admin` fully built: shell, routes, guards, all screens in §3.
2. `@servd/api` admin data layer (auth seam + hooks) and fixtures.
3. Any new `@servd/ui` components (with context.md + story + `admin` audience).
4. `ROUTES.ADMIN.*` in `@servd/core`.
5. `apps/admin/ADMIN-GAPS.md` — every backend gap / faked-placeholder recorded (e.g. `admin:call-reasons`
   if unmounted), same spirit as the owner app's `FIGMA-PASS-2.md` gap log.
6. Green gate + unit tests + a short screenshot set per route.

**Primary sources to re-read while implementing (do not trust this RFC over the code):**
- `backend/internal/modules/admin/admin.routes.go` and `admin.types.go` (exact endpoints + shapes).
- `backend/internal/platform/auth/perms.go` (the `AdminPerm*` constants).
- `apps/owner/src/**` (data-layer + screen patterns to copy) and `packages/api/src/**` (apiClient, EP,
  mock registry, decodeAudience).
- `web/CLAUDE.md` + `web/rules.md` (monorepo rules, the gate, no-tailwind-in-screens).

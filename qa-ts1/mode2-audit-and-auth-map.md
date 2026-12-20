# TS1 — Mode-2 (source) audit + auth-entry map (all apps)

**Tester:** TS1 [eebbc5] · **Date:** 2026-12-20
**Scope:** cross-cutting source audits (no backend needed) + how each app is entered/authed (drives Mode-1 planning).
**Status:** Mode-2 done for all 5 apps. Mode-1 (browser) pending CORS (owner/kitchen/waiter) + admin operator email + :8090 uptime.

---

## Cross-cutting source audit — all apps

Headline result: **the codebase is disciplined.** The persona's usual rule-violation hunt comes back almost empty — the real bugs here are runtime/logic (G01, O01, O02), which need the browser, not grep.

| App | Tailwind-in-screens (§3: must be 0) | lucide direct | console.log | raw DOM in screens | `useMutation` w/o onError |
|-----|------|------|------|------|------|
| guest   | 0 | 0 | 0 | (TS2: 1 getElementById for scroll — nit) | none |
| owner   | 0 | 0 | 0 | 0 | 7 files flagged by grep → **FALSE POSITIVE** (see below) |
| kitchen | 0 | 0 | 0 | 0 | 0 |
| waiter  | 0 | 0 | 0 | 0 | 0 |
| admin   | 0 | 0 | 0 | 0 | 1 flagged → handled at login screen (login.error display) |

### The "missing onError" false positive (owner + admin)
The grep `useMutation` files without `onError` flags 7 owner hooks + 1 admin hook. **Investigated — not bugs.** Architecture is **thin mutation hooks + error handling at the call site**:
- Owner `orders` board: every action goes through a `run()` helper (`orders-screen.tsx:136`) with try/catch → success + error toasts, plus a `busyId` double-submit guard. Verified.
- Owner `settings`: 18+ call sites pass `onError: () => toast(...)` at `.mutate()` (plan/invite/role/billing/taxes/profile/preferences/security/devices). Verified.
- Admin `use-auth`: the login screen renders `login.error.message` (`login-screen.tsx:39-41`). Verified.

Report this category as **investigated & cleared**, NOT as a bug. (Caveat to confirm at Mode-1: that the error toasts actually *fire* on a real backend rejection — grep proves the handler exists, runtime proves it shows.)

### `any` usages
- owner: 1 hit = inside a comment (`use-publish-dishes.ts:29`), not a type. Clean.

---

## Auth-entry map (how each app is reached — drives what's testable)

| App | In-app login? | Mechanism | From-zero (no session) behavior | Subject to O02 (shared reload-logout)? |
|-----|------|------|------|------|
| **guest** | n/a (public) | table code / QR | public menu, no auth | No (no auth) |
| **admin** | **YES** | `/admin/login` → OTP → `/admin/verify`. Reuses `auth.OTPStore` ⇒ **`000000` works**. Separate aud:admin, **no refresh** realm (ledger: exempt from O02). | shows login screen | **No** (own realm) |
| **waiter** | partial | `/waiter/login` is a **4-digit PIN** (`/auth/pin/verify`, mock 4321) reached from logout/timeout; needs an existing `user` session first (OTP). Distinguishes wrong-PIN vs dead-connection (good). | depends on session | **Yes** (shared @servd/api auth) |
| **owner** | **NO** | shared OTP session only; no in-app login screen | **O-00:** hard-redirect to `AUTH_BASE_URL` (localhost:5173 / accounts host) → ERR_CONNECTION_REFUSED in dev | **Yes** |
| **kitchen** | **NO** | `RequireAuth` guard → hands off to shared Servd front door (`ENV.AUTH_BASE_URL`) | same O-00-style bounce as owner | **Yes** |

### Implications for Mode-1
- **admin** = fully E2E-testable once I have the operator email (OTP `000000`). Highest-value authed app untouched by any pass.
- **owner / kitchen** = no in-app login → to test authed screens I must inject a session (tokens from a scripted signup against :8090), or the coordinator provides a path. From-zero both bounce to a dead auth host (O-00). Will need a token-injection approach for Mode-1.
- **waiter** = needs an OTP session established first, then the PIN lock is testable.
- **O02 pre-flag:** owner, kitchen, waiter all share `@servd/api` AuthProvider → all three expected to show the reload-logout. I'll reproduce + reference O02, not re-number.

---

## Owner-specific confirmed (Mode-2)
- **O01 independently confirmed (source):** `apps/owner/src/features/dashboard/api/dashboard-placeholders.ts` hardcodes `bestSeller: Catfish peppersoup ₦311,939.32 · 124 orders`, `lowestSeller: Rabbit peppersoup`, `avgPrep: 18 mins`, `ownerFirstName: 'Adaeze'`. The FILE is honestly commented as faked ("kept out of the real query hooks"). **The open question is Mode-1 only:** does the rendered dashboard visually present these as real data (no "sample"/"demo" marking) to an owner with 0 orders? That determines whether it's a shipped-misleading-data bug (O01) or acceptable placeholder. Pending owner Mode-1.

---

## Next (when unblocked)
1. :8090 back → finish **guest** Mode-1 (menu/cart/pay/calls, break-it, money math, 4 RQ states).
2. admin email → **admin** full E2E.
3. CORS widened → **owner → kitchen → waiter** Mode-1 (inc. independent O02 repro, O01 render check).

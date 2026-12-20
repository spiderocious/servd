# Waiter auth model — first-login + PIN quick-unlock (W-01 / W-10)

**Decision (Feranmi, 2026-12-20):** "Add a real first-login + keep PIN as quick-unlock."

## The findings this resolves
- **W-01 (P1):** a fully logged-out / fresh waiter device can NEVER sign in — `POST /auth/pin/verify`
  sits behind `m.auth` and requires an existing `CurrentPrincipal` (a live JWT). Cold PIN entry 401s
  with a misleading "Wrong PIN."
- **W-10 (P2):** "Log out" (waiter-me-screen.tsx) only navigates to the PIN lock WITHOUT clearing the
  session; a reload can strand an authed waiter on the lock with no automatic way back into the app.

## Key architectural fact (why this is FE-only, no new backend endpoint)
A **staff cold-login already exists and works** — TS2 verified it in E2E #4:
`POST /auth/login {email}` → OTP challenge → `{email, code}` → tokens with **`aud=staff`**
(SV-AUTH-OK-0003). The gap is purely that **the waiter app never exposes a sign-in entry** — its only
entry is the PIN lock, which can't cold-auth.

The intended production model (same as owner/kitchen, sprint 011) is: **login lives in the shared
accounts app** (`accounts.getservd.io`). Owner/kitchen guards bounce a no-session user there
(`${AUTH_BASE_URL}/login?target=<app>&redirect_uri=…/auth/callback`) and receive tokens via the
cross-app handoff. The waiter app should do the **same** for a genuine no-session state.

## The model (target)
Two distinct states, currently conflated because the PIN lock deliberately keeps the session alive:

| State | Condition | Behaviour |
|---|---|---|
| **No session** (cold device, fresh, or truly signed out) | no refresh token / restore → null | **Bounce to the accounts app** (`target=waiter`), exactly like owner/kitchen. This IS the "real first-login." |
| **Live session, locked** | refresh token present + user restored, device deliberately locked | Show the **PIN quick-unlock** (the existing `/waiter/login` screen) — re-lock, not login. |

## Changes

### 1. Waiter guard (`apps/waiter/src/app/guards.tsx`) — FE, done-able now
Mirror owner/kitchen's `RequireAuth`: when restore settles with **no user**, hard-redirect to
`${ENV.AUTH_BASE_URL}/login?target=waiter&redirect_uri=…/auth/callback` instead of `<Navigate to=
WAITER.LOGIN>`. The PIN lock is no longer the no-session destination.

### 2. The PIN lock becomes an explicit "locked" state, not the no-session fallback
Reaching `/waiter/login` should imply a live-but-locked session. Two sub-options for how a device
enters the lock (pick in review):
  a. **Idle/explicit lock keeps the session** (current intent): "Lock this device" keeps tokens,
     navigates to `/waiter/login`; the PIN re-verifies against the live principal. Reload of a locked
     device: the login route, if it has a session, stays on the PIN (correct). If it has NO session,
     the guard (change 1) sends it to accounts.
  b. A reload while *unlocked and live* must land back in the app, not the lock — see W-10 fix below.

### 3. W-10 reload strand
The login route currently has no "already fully authed and NOT deliberately locked → return to app"
path. Add an explicit `locked` flag (sessionStorage, set when the user taps Lock) so the app can tell
"deliberately locked" (stay on PIN) from "authed, reloaded, never locked" (bounce to CALLS). Without
the flag, a live session on `/waiter/login` is ambiguous; the flag disambiguates cleanly.

### 4. "Log out of this device" (waiter-me-screen.tsx:94) must be a REAL logout
Change `logout = () => navigate(WAITER.LOGIN)` to call `useAuth().logout()` (clears the session),
then the guard sends to accounts. "Lock" (keep session, show PIN) and "Log out" (end session) become
two distinct, honest actions.

## Backend
**None required** for the core fix — `/auth/login` + OTP already mints an `aud=staff` session, and the
accounts app + cross-app handoff (sprint 011) already exist. The only open backend-ish question is
whether the accounts app's `target=waiter` is wired (owner/kitchen use `target=owner`/`target=kitchen`);
confirm the accounts app accepts `target=waiter` and redirects back to the waiter origin.

## Status
Interim FE honesty fixes already shipped this session (not the full model): principal-less 401 now
says "Your session has ended. Please sign in again." (not "Wrong PIN"); the "Not X? Switch user" link
now calls `logout()`; the null-name leak ("Welcome back, there") is fixed. The full guard→accounts
bounce (change 1) + real logout (change 4) + locked-flag (change 3) are the remaining model work —
flagged for review because change 1 alters the waiter entry behaviour and depends on `target=waiter`
being accepted by the accounts app.

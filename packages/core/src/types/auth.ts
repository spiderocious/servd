/** Mirrors the real `user` shape returned by POST /auth/signup, POST /auth/login and GET /auth/me
 * (confirmed live against the local backend — all three return the identical shape). */
export interface AuthUser {
  id: string
  businessId: string
  name: string
  email: string
  phone: string | null
  status: string
  roleId: string
  /** Display name of the role ("Owner"/"Manager"/"Kitchen"/"Waiter"/…), "" if unassigned. Route
   * Kitchen/Waiter login on this, not on a permission-set guess — GAP 1/4 gave Kitchen
   * `take-orders`+`table-calls` too, so a permission heuristic now misclassifies it. */
  roleName: string
  permissions: string[]
  homeBranchId: string
  createdAt: string
}

export type AuthAudience = 'owner' | 'staff' | 'admin'

/** Returned by POST /auth/login and POST /auth/signup when called with no `code` (the "initiate"
 * phase) — the server names the credential step it wants next. Today it's always `"otp"`; the other
 * values are seamed in for later (password/passkey/TOTP/trusted-device-skip) so the client renders
 * from this field rather than assuming OTP. See auth-method-negotiation-design.md. */
export interface ChallengeView {
  challenge: 'otp' | 'password' | 'passkey' | 'totp' | 'none'
  channel?: 'email'
  expiresInSeconds?: number
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  accessExpiresAt: string
  refreshExpiresAt: string
}

/** One pickable (business × role/app) entry on the access-selection screen (sprint 021 F3). An identity
 * holding several memberships — or a single role that opens both kitchen and waiter — yields several of
 * these. `app` is the target slug the pick hands off to. */
export interface Access {
  businessId: string
  businessName: string
  businessSlug: string
  roleId?: string
  roleName: string
  roleKind: 'owner' | 'builtin' | 'custom'
  app: 'owner' | 'kitchen' | 'waiter'
}

/** POST /auth/accesses response: the identity, a short-lived identity token, and the flattened access
 * list. Empty `accesses` ⇒ the FE routes into onboarding (zero-access guard, F6). */
export interface AccessesView {
  identityId: string
  displayName: string
  email: string
  identityToken: string
  expiresInSeconds: number
  accesses: Access[]
}

// NOTE: `decodeAudience(accessToken)` (reads the JWT `aud` claim for client-side UX) lives in
// `@servd/api` (`auth/decode-audience.ts`), not here — it relies on the browser `atob` global, and
// `@servd/core` is pure TS with no DOM lib. Import it from `@servd/api`.

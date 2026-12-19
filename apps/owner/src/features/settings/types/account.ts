/**
 * Per-user account-security views for the Settings → Security tab, mirroring the backend
 * `/owner/account/*` contract (#1 password / #2 TOTP 2FA / #4 sessions).
 *
 * Not in `@servd/core` — these are owner-app view types. Kept here beside the other settings types.
 */

/** GET /owner/account/2fa/totp — current two-step state. */
export interface TwoFactorView {
  /** Whether TOTP is enrolled and active. */
  enabled: boolean
  /** The authenticator app label captured at enrol time, e.g. "Google Authenticator". Null until set. */
  app: string | null
  /** ISO timestamp TOTP was turned on, or null. */
  enabledAt: string | null
  /** How many single-use backup codes remain unused. */
  backupCodesRemaining: number
}

/**
 * POST /owner/account/2fa/totp/enrol — starts enrolment: returns the shared secret + an otpauth URI
 * (for a QR) that the user adds to their authenticator. Enrolment is NOT active until a code from the
 * app is confirmed via the verify step.
 */
export interface TotpEnrolView {
  secret: string
  otpauthUri: string
}

/**
 * POST /owner/account/2fa/totp/verify — confirms the 6-digit code and activates TOTP. The backup
 * codes are returned HERE, once, and never again; the UI must show them before closing.
 * Also the response of POST /owner/account/2fa/backup-codes (regenerate).
 */
export interface BackupCodesView {
  codes: string[]
  twoFactor: TwoFactorView
}

/**
 * GET /owner/account/sessions row. `deviceLabel` + `location` are nullable: deviceLabel is parsed
 * from the login User-Agent (null for an unrecognised UA), and location is resolved from the login IP
 * (null until a geo provider is configured, and on sessions created before enrichment landed).
 * `userName` is joined server-side and is always real.
 */
export interface SessionView {
  id: string
  deviceLabel: string | null
  location: string | null
  userName: string
  current: boolean
  createdAt: string
  lastUsedAt: string
  expiresAt: string
}

export interface ChangePasswordInput {
  currentPassword: string
  newPassword: string
}

/** DELETE /owner/business — type-the-name-to-confirm soft close. */
export interface DeleteBusinessInput {
  confirmName: string
  reason?: string
}

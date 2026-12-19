/**
 * Mock fixtures for the owner **account security** surface — the Settings → Security tab
 * (#1 password / #2 TOTP 2FA / #4 sessions) plus the soft **delete restaurant** action.
 *
 * Endpoints (relative to `/api/v1`, see `EP.*`):
 *   POST   /owner/account/password              → {}                 (SV-ACC-ERR-0002 on wrong current)
 *   GET    /owner/account/2fa/totp              → TwoFactorView
 *   POST   /owner/account/2fa/totp/enrol        → TotpEnrolView      (secret + otpauth URI)
 *   POST   /owner/account/2fa/totp/verify       → BackupCodesView    (codes shown once; activates)
 *   POST   /owner/account/2fa/totp/disable      → TwoFactorView
 *   POST   /owner/account/2fa/backup-codes      → BackupCodesView    (regenerate)
 *   GET    /owner/account/sessions              → SessionView[]
 *   DELETE /owner/account/sessions/:id          → {}
 *   POST   /owner/account/sessions/revoke-others→ {}
 *   DELETE /owner/business                      → {}                 (SV-BIZ-ERR-0008 / -0009)
 *
 * State is module-local so the flows feel real within a session: enrol→verify flips `enabled`,
 * revoke removes the row, revoke-others keeps only the current session, delete 409s on a second call.
 *
 * Mirrors the backend contract relayed by the backend engineer: deviceLabel + location are NULLABLE
 * (location null until a geo provider is wired), userName is always real. Password min is 10.
 */

import { mockError, registerMocks } from '../mock-registry'

// ── View types (mirror apps/owner/.../types/account.ts) ─────────────────────────────────────────

interface TwoFactorView {
  enabled: boolean
  app: string | null
  enabledAt: string | null
  backupCodesRemaining: number
}
interface SessionView {
  id: string
  deviceLabel: string | null
  location: string | null
  userName: string
  current: boolean
  createdAt: string
  lastUsedAt: string
  expiresAt: string
}

// ── Mutable state ────────────────────────────────────────────────────────────────────────────────

const MOCK_PASSWORD = 'owner-pass-10' // the "current" password the mock accepts (≥10 chars)

let twoFactor: TwoFactorView = {
  enabled: true,
  app: 'Google Authenticator',
  enabledAt: '2026-03-03T09:12:00Z',
  backupCodesRemaining: 6,
}

function freshCodes(): string[] {
  // Deterministic-ish 4-4 digit codes so the UI has something tabular to show.
  const rnd = () => String(Math.floor(1000 + Math.random() * 9000))
  return Array.from({ length: 6 }, () => `${rnd()}-${rnd()}`)
}

const OWNER_NAME = 'Adaeze Okafor'
const iso = (daysAgo: number) => new Date(Date.now() - daysAgo * 86_400_000).toISOString()
const inDays = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString()

let sessions: SessionView[] = [
  {
    id: 'ses_current',
    deviceLabel: 'Mac · Chrome',
    location: 'Lagos, NG',
    userName: OWNER_NAME,
    current: true,
    createdAt: iso(0),
    lastUsedAt: new Date().toISOString(),
    expiresAt: inDays(30),
  },
  {
    id: 'ses_iphone',
    deviceLabel: 'iPhone · Safari',
    location: 'Lagos, NG',
    userName: OWNER_NAME,
    current: false,
    createdAt: iso(2),
    lastUsedAt: new Date(Date.now() - 2 * 3_600_000).toISOString(),
    expiresAt: inDays(28),
  },
  {
    // An unrecognised UA + no geo → both null, to exercise the nullable render path.
    id: 'ses_tablet',
    deviceLabel: null,
    location: null,
    userName: 'Shared device',
    current: false,
    createdAt: iso(9),
    lastUsedAt: new Date(Date.now() - 20 * 60_000).toISOString(),
    expiresAt: inDays(21),
  },
  {
    id: 'ses_windows',
    deviceLabel: 'Windows PC · Edge',
    location: null,
    userName: 'Tunde Bakare',
    current: false,
    createdAt: iso(3),
    lastUsedAt: iso(3),
    expiresAt: inDays(27),
  },
]

let businessDeleted = false

// ── Handlers ───────────────────────────────────────────────────────────────────────────────────

registerMocks([
  {
    method: 'POST',
    pattern: '/owner/account/password',
    handler: ({ body }) => {
      const b = (body ?? {}) as { currentPassword?: string; newPassword?: string }
      if (b.currentPassword !== MOCK_PASSWORD) {
        mockError({
          status: 422,
          code: 'SV-ACC-ERR-0002',
          message: 'That current password is not right.',
          severity: 'body-validation',
          fields: { currentPassword: 'That current password is not right.' },
        })
      }
      if (!b.newPassword || b.newPassword.length < 10) {
        mockError({
          status: 422,
          code: 'SV-ACC-ERR-0003',
          message: 'Use at least 10 characters.',
          severity: 'body-validation',
          fields: { newPassword: 'Use at least 10 characters.' },
        })
      }
      return {}
    },
  },
  {
    method: 'GET',
    pattern: '/owner/account/2fa/totp',
    handler: () => twoFactor,
  },
  {
    method: 'POST',
    pattern: '/owner/account/2fa/totp/enrol',
    handler: () => ({
      secret: 'JBSWY3DPEHPK3PXP',
      otpauthUri:
        'otpauth://totp/Servd:owner@servd.app?secret=JBSWY3DPEHPK3PXP&issuer=Servd&algorithm=SHA1&digits=6&period=30',
    }),
  },
  {
    method: 'POST',
    pattern: '/owner/account/2fa/totp/verify',
    handler: ({ body }) => {
      const code = String((body as { code?: string })?.code ?? '')
      if (!/^\d{6}$/.test(code)) {
        mockError({
          status: 422,
          code: 'SV-ACC-ERR-0004',
          message: 'Enter the 6-digit code from your authenticator app.',
          severity: 'body-validation',
          fields: { code: 'Enter the 6-digit code from your app.' },
        })
      }
      const codes = freshCodes()
      twoFactor = {
        enabled: true,
        app: 'Authenticator app',
        enabledAt: new Date().toISOString(),
        backupCodesRemaining: codes.length,
      }
      return { codes, twoFactor }
    },
  },
  {
    method: 'POST',
    pattern: '/owner/account/2fa/totp/disable',
    handler: () => {
      twoFactor = { enabled: false, app: null, enabledAt: null, backupCodesRemaining: 0 }
      return twoFactor
    },
  },
  {
    method: 'POST',
    pattern: '/owner/account/2fa/backup-codes',
    handler: () => {
      const codes = freshCodes()
      twoFactor = { ...twoFactor, backupCodesRemaining: codes.length }
      return { codes, twoFactor }
    },
  },
  {
    method: 'GET',
    pattern: '/owner/account/sessions',
    handler: () => sessions,
  },
  {
    method: 'DELETE',
    pattern: '/owner/account/sessions/:id',
    handler: ({ params }) => {
      sessions = sessions.filter((s) => s.id !== params.id || s.current)
      return {}
    },
  },
  {
    method: 'POST',
    pattern: '/owner/account/sessions/revoke-others',
    handler: () => {
      sessions = sessions.filter((s) => s.current)
      return {}
    },
  },
  {
    method: 'DELETE',
    pattern: '/owner/business',
    handler: ({ body }) => {
      if (businessDeleted) {
        mockError({
          status: 409,
          code: 'SV-BIZ-ERR-0009',
          message: 'This restaurant has already been closed.',
          severity: 'conflict',
        })
      }
      const confirmName = String((body as { confirmName?: string })?.confirmName ?? '').trim()
      // Matches the seeded business name in owner-business-and-team.ts ('The Peppersoup Villa'),
      // case-insensitive, per the backend contract — same name the UI reads from useBusinessProfile().
      if (confirmName.toLowerCase() !== 'the peppersoup villa') {
        mockError({
          status: 422,
          code: 'SV-BIZ-ERR-0008',
          message: 'That does not match your restaurant name.',
          severity: 'body-validation',
          fields: { confirmName: 'That does not match your restaurant name.' },
        })
      }
      businessDeleted = true
      return {}
    },
  },
])

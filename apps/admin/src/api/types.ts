/**
 * Admin console wire types — TS mirrors of `backend/internal/modules/admin/admin.types.go`
 * (re-read 2026-12-19 against the live code). Go `time.Time` → ISO string; `*time.Time` (omitempty)
 * → optional string; `uuid.UUID` → string. These are the exact shapes the admin data layer sends and
 * receives, so screens render off them directly.
 */

/* ── Permissions (mirror of platform/auth/perms.go AdminPerm*). Gate nav + actions on these. ── */
export const ADMIN_PERM = {
  CONFIG: 'admin:config',
  PROVIDERS: 'admin:providers',
  BUSINESSES: 'admin:businesses',
  USERS: 'admin:users',
  MONEY: 'admin:money',
  DASHBOARDS: 'admin:dashboards',
  CALL_REASONS: 'admin:call-reasons',
  SUPPORT: 'admin:support',
} as const
export type AdminPerm = (typeof ADMIN_PERM)[keyof typeof ADMIN_PERM]

/** Admin roles as the backend issues them (perms.go). */
export type AdminRole = 'super_admin' | 'support' | 'finance_ops' | 'read_only'

/* ── Auth ── */
export interface LoginStartReq {
  email: string
}
export interface LoginVerifyReq {
  email: string
  code: string
}
export interface AdminView {
  id: string
  email: string
  name: string
  role: string
  perms: string[]
  active: boolean
  createdAt: string
  lastSeenAt?: string
}
export interface SessionView {
  token: string
  expiresAt: string
  admin: AdminView
}

/* ── Config / flags ── */
export interface FlagView {
  key: string
  value: string
  label: string
}
export interface SetFlagReq {
  key: string
  value: string
}

/* ── Providers ── */
export interface ProviderView {
  capability: string
  active: string
  available: string[]
}
export interface SwitchProviderReq {
  capability: string
  name: string
}

/* ── Businesses ── */
export type BusinessStatus = 'active' | 'suspended' | string
export interface BusinessRow {
  id: string
  name: string
  slug: string
  status: string
  currency: string
  createdAt: string
  planCode?: string
  planName?: string
  subscriptionStatus?: string
  suspendedReason?: string
  suspendedAt?: string
}
export interface BusinessPage {
  items: BusinessRow[]
  total: number
  page: number
  size: number
}
export interface BusinessDetailView {
  id: string
  name: string
  slug: string
  type?: string
  status: string
  currency: string
  timezone: string
  createdAt: string
  planCode?: string
  planName?: string
  subscriptionStatus?: string
  subscriptionCycle?: string
  currentPeriodEnd?: string
  trialEndsAt?: string
  suspendedReason?: string
  suspendedAt?: string
}
export interface SuspendReq {
  reason: string
}

/* ── Money ops ── */
export interface AdminRefundReq {
  businessId: string
  paymentId: string
  /** 0 = full refund. */
  amountMinor: number
  currency?: string
  reason?: string
}
export interface AdminPayoutRetryReq {
  businessId: string
  payoutId: string
}

/* ── Dashboard / trace / audit ── */
export interface DashboardView {
  businessesTotal: number
  businessesActive: number
  businessesSuspended: number
  subscriptionsTrialing: number
  subscriptionsActive: number
  subscriptionsPastDue: number
  payoutsPending: number
  payoutsProcessing: number
}
export type CodeSeverity = 'info' | 'warn' | 'error' | 'success' | string
export interface CodeView {
  identity: string
  messageKey: string
  severity: string
  httpStatus: number
  message: string
}
export interface AuditView {
  id: string
  businessId?: string
  actorId: string
  actorRole: string
  action: string
  details?: Record<string, unknown>
  where?: string
  at: string
}

/* ── Operators ── */
export interface CreateAdminReq {
  email: string
  name?: string
  role: string
}
export interface UpdateAdminReq {
  role?: string
  active?: boolean
}

/**
 * Admin console endpoints (`/admin/*`), relative to `/api/v1` (apiClient composes base URL + the
 * prefix). The shared `@servd/api` `EP` deliberately EXCLUDES `/admin/*` (see its header comment) —
 * they belong to this app. Verified 1:1 against the live backend route table
 * (`backend/internal/modules/admin/admin.routes.go`, re-read 2026-12-19); a static path is a plain
 * string, a path with a param is a function. Never write an admin path inline in a screen.
 */
export const EP_ADMIN = {
  /* Auth (public — no admin token) */
  /* Support inbox (C-07, permission admin:support) */
  SUPPORT_TICKETS: '/admin/support/tickets',
  SUPPORT_TICKET: (id: string) => `/admin/support/tickets/${id}`,
  SUPPORT_REPLY: (id: string) => `/admin/support/tickets/${id}/reply`,
  SUPPORT_NOTES: (id: string) => `/admin/support/tickets/${id}/notes`,
  AUTH_LOGIN: '/admin/auth/login',
  AUTH_VERIFY: '/admin/auth/verify',
  ME: '/admin/me',

  /* Config / flags — admin:config */
  CONFIG: '/admin/config',

  /* Providers — admin:providers */
  PROVIDERS: '/admin/providers',

  /* Businesses — admin:businesses */
  BUSINESSES: '/admin/businesses',
  BUSINESS: (id: string) => `/admin/businesses/${id}`,
  BUSINESS_SUSPEND: (id: string) => `/admin/businesses/${id}/suspend`,
  BUSINESS_REACTIVATE: (id: string) => `/admin/businesses/${id}/reactivate`,

  /* Money ops — admin:money */
  MONEY_REFUND: '/admin/money/refund',
  MONEY_PAYOUT_RETRY: '/admin/money/payout-retry',

  /* Wallet console (sprint 015) — admin:money. Servd's own balances, a wallet by its 10-digit
   * servd_account_number + its journal feed, an audited top-up from platform_funding, and freeze. */
  MONEY_OVERVIEW: '/admin/money/overview',
  MONEY_TOP_UP: '/admin/money/top-up',
  MONEY_WALLET: (accountNo: string) => `/admin/money/wallets/${accountNo}`,
  MONEY_WALLET_FREEZE: (accountNo: string) => `/admin/money/wallets/${accountNo}/freeze`,

  /* Dashboards / trace-a-code / audit — admin:dashboards */
  OPS_DASHBOARD: '/admin/ops/dashboard',
  CODES: '/admin/codes',
  CODE: (code: string) => `/admin/codes/${code}`,
  AUDIT: '/admin/audit',

  /* Operators — admin:users (super_admin in practice) */
  OPERATORS: '/admin/operators',
  ROLES: '/admin/roles',
  ROLE: (key: string) => `/admin/roles/${key}`,
  ROLE_RESET: (key: string) => `/admin/roles/${key}/reset`,
  OPERATOR: (id: string) => `/admin/operators/${id}`,
} as const

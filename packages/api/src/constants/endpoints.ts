/**
 * Every backend route the frontend calls, keyed by domain, matching
 * ai-engineering/sprints/003-16-12-2026-backend-core/backend/API.md exactly.
 *
 * Paths are relative to `/api/v1` (the api-client composes the base URL + this prefix) except
 * `/healthz`/`/metrics`, which are served at the root and not used here. A path with a param is a
 * function; a static path is a plain string. Never write a path inline anywhere else — always
 * reference `EP.*`.
 *
 * Admin routes (`/admin/*`) are intentionally NOT included — they belong to the separate admin
 * console app's own endpoints file (see ai-engineering/sprints/004-17-12-2026-frontend-integration/admin/).
 */
export const EP = {
  /* Platform */
  STREAM: '/stream',

  /* Identity — auth, users, roles */
  AUTH_OTP: '/auth/otp',
  AUTH_SIGNUP: '/auth/signup',
  // Sprint 021 F5: identity-only signup (slimmed) — {email,name,code} → identity token for the wizard.
  AUTH_SIGNUP_IDENTITY: '/auth/signup/identity',
  AUTH_LOGIN: '/auth/login',
  AUTH_REFRESH: '/auth/refresh',
  AUTH_LOGOUT: '/auth/logout',
  AUTH_ME: '/auth/me',
  AUTH_PIN: '/auth/pin',
  AUTH_PIN_VERIFY: '/auth/pin/verify',
  // Cross-app login handoff (sprint 011): accounts. mints a one-time code (/authorize), the target
  // app burns it for tokens (/exchange, with an X-Servd-App header).
  AUTH_AUTHORIZE: '/auth/authorize',
  AUTH_EXCHANGE: '/auth/exchange',
  // Sprint 021 (F3 direct-mode login): one OTP → the identity's flattened access list + a short-lived
  // identity token the picker uses to authorize each pick.
  AUTH_ACCESSES: '/auth/accesses',
  // Sprint 021 (F8 in-app switcher): the authenticated identity's accesses (no OTP; resolved from the
  // session). Powers the restaurant/access switcher in the owner + staff shells.
  AUTH_MY_ACCESSES: '/auth/me/accesses',
  // Sprint 021 (F5/F6/F7 onboarding wizard): identity-token-authorized (no session yet).
  ONBOARDING_BUSINESSES: '/auth/onboarding/businesses',
  ONBOARDING_PROGRESS: '/auth/onboarding/progress',
  ONBOARDING_ADVANCE: '/auth/onboarding/advance',
  ONBOARDING_COMPLETE: '/auth/onboarding/complete',
  ONBOARDING_PLANS: '/auth/onboarding/plans',
  ONBOARDING_SUBSCRIBE: '/auth/onboarding/subscribe',
  OWNER_PERMISSIONS: '/owner/permissions',
  OWNER_ROLES: '/owner/roles',
  OWNER_ROLE: (roleId: string) => `/owner/roles/${roleId}`,
  OWNER_ROLE_RESET: (roleId: string) => `/owner/roles/${roleId}/reset`,
  OWNER_STAFF: '/owner/staff',
  // GAP 12: edit a teammate's name/phone/role/branch after invite.
  OWNER_STAFF_MEMBER: (staffId: string) => `/owner/staff/${staffId}`,

  /* Business — profile, branches, areas, devices, settings */
  OWNER_BUSINESS_PROFILE: '/owner/business/profile',
  OWNER_BUSINESS_BRANCHES: '/owner/business/branches',
  OWNER_BUSINESS_BRANCH: (branchId: string) => `/owner/business/branches/${branchId}`,
  OWNER_BUSINESS_BRANCH_AREAS: (branchId: string) => `/owner/business/branches/${branchId}/areas`,
  OWNER_BUSINESS_AREAS: '/owner/business/areas',
  OWNER_BUSINESS_BRANCH_DEVICES: (branchId: string) => `/owner/business/branches/${branchId}/devices`,
  OWNER_BUSINESS_DEVICES: '/owner/business/devices',
  OWNER_BUSINESS_DEVICE_LOCK: (deviceId: string) => `/owner/business/devices/${deviceId}/lock`,
  OWNER_BUSINESS_SETTINGS: '/owner/business/settings',
  /** Soft-delete the whole tenant (owner-only). Body { confirmName, reason? }; the owner is signed
   * out everywhere on success. */
  OWNER_BUSINESS: '/owner/business',

  /* Account security — per-user password / TOTP 2FA / signed-in sessions (/owner/account/*) */
  OWNER_ACCOUNT_PASSWORD: '/owner/account/password',
  OWNER_ACCOUNT_2FA_TOTP: '/owner/account/2fa/totp',
  OWNER_ACCOUNT_2FA_TOTP_ENROL: '/owner/account/2fa/totp/enrol',
  OWNER_ACCOUNT_2FA_TOTP_VERIFY: '/owner/account/2fa/totp/verify',
  OWNER_ACCOUNT_2FA_TOTP_DISABLE: '/owner/account/2fa/totp/disable',
  OWNER_ACCOUNT_2FA_BACKUP_CODES: '/owner/account/2fa/backup-codes',
  OWNER_ACCOUNT_SESSIONS: '/owner/account/sessions',
  OWNER_ACCOUNT_SESSION: (sessionId: string) => `/owner/account/sessions/${sessionId}`,
  OWNER_ACCOUNT_SESSIONS_REVOKE_OTHERS: '/owner/account/sessions/revoke-others',

  /* Config / reference data */
  CONFIG_RATES: '/config/rates',
  CONFIG_PUBLIC: '/config/public',
  CONFIG_REF: '/config/ref',
  REF_CALL_REASONS: '/ref/call-reasons',
  OWNER_CALL_REASONS: '/owner/call-reasons',
  OWNER_CALL_REASON: (id: string) => `/owner/call-reasons/${id}`,
  REF_BANKS: '/ref/banks',
  /** Contact support (C-07): public POST, rate-limited per IP. */
  SUPPORT_REQUESTS: '/support/requests',
  /** C-07 tickets (signed-in users: their OWN conversations only). */
  SUPPORT_TICKETS: '/support/tickets',
  SUPPORT_TICKET: (id: string) => `/support/tickets/${id}`,
  SUPPORT_TICKET_MESSAGES: (id: string) => `/support/tickets/${id}/messages`,
  SUPPORT_TICKET_RESOLVE: (id: string) => `/support/tickets/${id}/resolve`,
  SUPPORT_TICKET_REOPEN: (id: string) => `/support/tickets/${id}/reopen`,
  SUPPORT_UNREAD: '/support/unread',
  SUPPORT_PREFILL: '/support/prefill',

  /* Tax */
  OWNER_TAXES: '/owner/taxes',
  OWNER_TAX: (id: string) => `/owner/taxes/${id}`,
  OWNER_TAX_PREVIEW: '/owner/taxes/preview',

  /* Menu — guest menu, authoring, kitchen board */
  GUEST_MENU: (tableToken: string) => `/menu/${tableToken}`,
  /** Public read of an owner menu-preview (the signed token is the credential; read-only). */
  GUEST_MENU_PREVIEW: (token: string) => `/menu-preview/${token}`,
  /** Owner mints a long-lived signed preview link ({groupId?} — omit for every menu). */
  OWNER_MENU_PREVIEW_LINKS: '/owner/menu-preview-links',
  OWNER_MENU_GROUPS: '/owner/menu-groups',
  OWNER_MENU_GROUP: (id: string) => `/owner/menu-groups/${id}`,
  OWNER_MENU_GROUP_CATEGORIES: (id: string) => `/owner/menu-groups/${id}/categories`,
  OWNER_MENU_GROUP_ITEMS: (id: string) => `/owner/menu-groups/${id}/items`,
  OWNER_MENU_GROUP_VARIATION_SETS: (id: string) => `/owner/menu-groups/${id}/variation-sets`,
  OWNER_MENU_GROUP_SIDE_SETS: (id: string) => `/owner/menu-groups/${id}/side-sets`,
  OWNER_MENU_ITEM: (itemId: string) => `/owner/items/${itemId}`,
  /** Bulk action over many dishes: duplicate | status | move-category | delete (per-dish results). */
  OWNER_ITEMS_BULK: '/owner/item-bulk',
  /** Bulk action over many menus: publish | unpublish | delete (per-menu results). */
  OWNER_MENU_GROUPS_BULK: '/owner/menu-group-bulk',
  KITCHEN_MENU: '/kitchen/menu',
  // GAP 2: full named item list + per-size/add-on state for the kitchen 86-board.
  KITCHEN_ITEMS: '/kitchen/items',
  KITCHEN_AVAILABILITY: '/kitchen/availability',

  /* Order — guest order, register, kitchen tickets, sessions */
  GUEST_ORDER: (tableToken: string) => `/orders/${tableToken}`,
  /** FLAG-23: real guest-initiated charge — creates a pending PaymentRow so the provider webhook
   * (real or mock) has something to find and actually flip the order to paid. */
  GUEST_ORDER_PAY: (tableToken: string) => `/orders/${tableToken}/pay`,
  /** Read-only price preview of a basket: subtotal, taxes, total (nothing is placed). */
  GUEST_ORDER_QUOTE: (tableToken: string) => `/orders/${tableToken}/quote`,
  ORDER_TRACK: (ref: string) => `/orders/ref/${ref}/track`,
  /** FLAG-17: owner's cross-branch, date-filterable, cursor-paginated sales archive. */
  OWNER_ORDERS: '/owner/orders',
  STAFF_ORDER: (id: string) => `/staff/orders/${id}`,
  STAFF_ORDER_SERVE: (id: string) => `/staff/orders/${id}/serve`,
  STAFF_ORDER_VOID: (id: string) => `/staff/orders/${id}/void`,
  STAFF_ORDER_BUMP_PREP: (id: string) => `/staff/orders/${id}/bump-prep`,
  STAFF_BRANCH_ORDERS: (branchId: string) => `/staff/branches/${branchId}/orders`,
  // GAP 5: pass ?status= — omitted/'active' (default, not-ready), 'ready', or 'all'.
  STAFF_BRANCH_TICKETS: (branchId: string) => `/staff/branches/${branchId}/tickets`,
  STAFF_BRANCH_SESSIONS: (branchId: string) => `/staff/branches/${branchId}/sessions`,
  // GAP 9: occupied-table floor plan (ownership, seated count, open-order count).
  STAFF_BRANCH_FLOOR: (branchId: string) => `/staff/branches/${branchId}/floor`,
  // GAP 7: kitchen stations for the branch.
  STAFF_BRANCH_STATIONS: (branchId: string) => `/staff/branches/${branchId}/stations`,
  STAFF_STATION: (stationId: string) => `/staff/stations/${stationId}`,
  STAFF_TICKET: (ticketId: string) => `/staff/tickets/${ticketId}`,
  STAFF_TICKET_START: (ticketId: string) => `/staff/tickets/${ticketId}/start`,
  STAFF_TICKET_READY: (ticketId: string) => `/staff/tickets/${ticketId}/ready`,
  STAFF_TICKET_LINE_DONE: (ticketId: string, lineId: string) =>
    `/staff/tickets/${ticketId}/lines/${lineId}/done`,
  // GAP 7: route (or clear, with stationId: null) a ticket to a station.
  STAFF_TICKET_STATION: (ticketId: string) => `/staff/tickets/${ticketId}/station`,
  STAFF_SESSION: (sessionId: string) => `/staff/sessions/${sessionId}`,
  STAFF_SESSION_CLOSE: (sessionId: string) => `/staff/sessions/${sessionId}/close`,
  // GAP 9: floor actions — assign/clear the owning waiter, set the guest count.
  STAFF_SESSION_ASSIGN: (sessionId: string) => `/staff/sessions/${sessionId}/assign`,
  STAFF_SESSION_SEATED: (sessionId: string) => `/staff/sessions/${sessionId}/seated`,

  /* Call — waiter calls (guest + staff) */
  GUEST_CALL: (tableToken: string) => `/calls/${tableToken}`,
  CALL_TRACK: (id: string) => `/calls/track/${id}`,
  CALL_TRACK_CANCEL: (id: string) => `/calls/track/${id}/cancel`,
  STAFF_CALL: (id: string) => `/staff/calls/${id}`,
  STAFF_CALL_ACCEPT: (id: string) => `/staff/calls/${id}/accept`,
  STAFF_CALL_PASS: (id: string) => `/staff/calls/${id}/pass`,
  STAFF_CALL_DONE: (id: string) => `/staff/calls/${id}/done`,
  STAFF_CALL_CANCEL: (id: string) => `/staff/calls/${id}/cancel`,
  /** A waiter raising a hand to the floor (source=staff): same board + lifecycle as guest/kitchen calls. */
  STAFF_CALL_HELP: (branchId: string) => `/staff/branches/${branchId}/calls/help`,
  STAFF_BRANCH_CALLS: (branchId: string) => `/staff/branches/${branchId}/calls`,
  STAFF_KITCHEN_CALL_WAITER: '/staff/kitchen/call-waiter',

  /* Shift — my shift + owner scheduling */
  STAFF_SHIFT: '/staff/shift',
  STAFF_SHIFT_START: '/staff/shift/start',
  STAFF_SHIFT_BREAK: '/staff/shift/break',
  STAFF_SHIFT_RESUME: '/staff/shift/resume',
  STAFF_SHIFT_END: '/staff/shift/end',
  // GAP 10: who else is on shift right now — for the break-cover and hand-off pickers.
  STAFF_BRANCH_ROSTER: (branchId: string) => `/staff/branches/${branchId}/roster`,
  OWNER_SCHEDULE: '/owner/schedule',
  OWNER_SCHEDULE_ITEM: (id: string) => `/owner/schedule/${id}`,
  OWNER_BRANCH_SCHEDULE: (branchId: string) => `/owner/branches/${branchId}/schedule`,

  /* Payment — staff charge/cash/refund + webhooks */
  STAFF_PAYMENT_CHARGE: '/staff/payments/charge',
  STAFF_PAYMENT_CASH: '/staff/payments/cash',
  STAFF_PAYMENT: (id: string) => `/staff/payments/${id}`,
  STAFF_PAYMENT_REFUND: '/staff/payments/refund',
  STAFF_ORDER_PAYMENTS: (orderId: string) => `/staff/orders/${orderId}/payments`,
  WEBHOOK_PAYSHIGA: '/webhooks/payshiga',
  WEBHOOK_PAYSTACK: '/webhooks/paystack',
  WEBHOOK_MOCK: '/webhooks/mock',

  /* Subscription — plans + owner billing */
  PLANS: '/plans',
  OWNER_BILLING: '/owner/billing',
  OWNER_BILLING_PLAN: '/owner/billing/plan',
  /** FLAG-02: hosted add-card session — launch the returned hostedUrl, or (dev mock only) use the
   * synchronous authRef straight away, then POST OWNER_BILLING_CARD to store it. */
  OWNER_BILLING_CARD_INITIATE: '/owner/billing/card/initiate',
  OWNER_BILLING_CARD: '/owner/billing/card',
  OWNER_BILLING_CANCEL: '/owner/billing/cancel',
  OWNER_BILLING_PAUSE: '/owner/billing/pause',
  OWNER_BILLING_RESUME: '/owner/billing/resume',
  OWNER_BILLING_INVOICES: '/owner/billing/invoices',
  OWNER_BILLING_INVOICE: (id: string) => `/owner/billing/invoices/${id}`,

  /** Owner wallets (sprint 015): the restaurant's available + pending ("In settlement") balances,
   * read from the wallet ledger. The payout-balance endpoint stays for the withdrawable number; this
   * adds the honest In-settlement figure the finance design needs. */
  OWNER_WALLETS: '/owner/wallets',
  /** Owner automatic-payout setting (sprint 015 §8a): GET reads it, PUT toggles/configures it. Writes
   * scheme.auto_payout on the business `available` wallet; the worker's runAutoPayouts loop reads it. */
  OWNER_AUTO_PAYOUT: '/owner/auto-payout',

  /* Payout — owner withdrawals + bank reference */
  OWNER_PAYOUTS: '/owner/payouts',
  OWNER_PAYOUT: (id: string) => `/owner/payouts/${id}`,
  OWNER_PAYOUT_APPROVE: (id: string) => `/owner/payouts/${id}/approve`,
  OWNER_PAYOUT_REJECT: (id: string) => `/owner/payouts/${id}/reject`,
  OWNER_PAYOUT_BALANCE: '/owner/payout-balance',
  OWNER_PAYOUT_ACCOUNTS: '/owner/payout-accounts',
  /** Step 2 of adding a payout account: confirm the emailed code → the account is saved. */
  OWNER_PAYOUT_ACCOUNTS_CONFIRM: '/owner/payout-accounts/confirm',
  OWNER_PAYOUT_ACCOUNTS_RESEND: '/owner/payout-accounts/resend',
  /** The owner's payout PIN: GET = status (isSet/changedAt), PUT = set or change (never returns the PIN). */
  /** AI-Snap "Snap with your phone": owner creates + polls a session; the phone uses the public /snap/phone/:token routes. */
  OWNER_AISNAP_PHONE_SESSIONS: '/owner/aisnap/phone-sessions',
  OWNER_AISNAP_PHONE_SESSION: (token: string) => `/owner/aisnap/phone-sessions/${token}`,
  SNAP_PHONE: (token: string) => `/snap/phone/${token}`,
  SNAP_PHONE_PRESIGN: (token: string) => `/snap/phone/${token}/presign`,
  SNAP_PHONE_PHOTOS: (token: string) => `/snap/phone/${token}/photos`,
  OWNER_PAYOUT_PIN: '/owner/payout-pin',
  /** The ONLY route a PIN is sent to: exchanged for a one-time `pinRef` (sent as X-Pin-Ref on protected calls). */
  OWNER_PAYOUT_PIN_VERIFY: '/owner/payout-pin/verify',
  OWNER_PAYOUT_ACCOUNT_DEFAULT: (id: string) => `/owner/payout-accounts/${id}/default`,
  OWNER_RESOLVE_ACCOUNT: '/owner/resolve-account',

  /* Table — tables & QR + scan analytics */
  OWNER_TABLES: '/owner/tables',
  /** C-02 bulk actions (pause|resume|delete|move-area|menu-groups) with per-table results. */
  OWNER_TABLES_BULK: '/owner/table-bulk',
  OWNER_TABLE: (id: string) => `/owner/tables/${id}`,
  OWNER_TABLE_PAUSE: (id: string) => `/owner/tables/${id}/pause`,
  OWNER_TABLE_RESUME: (id: string) => `/owner/tables/${id}/resume`,
  OWNER_TABLE_MENU_GROUPS: (id: string) => `/owner/tables/${id}/menu-groups`,
  OWNER_TABLE_QR: (id: string) => `/owner/tables/${id}/qr`,
  OWNER_TABLE_SCANS: (id: string) => `/owner/tables/${id}/scans`,
  /** Live availability of a candidate table link: `?slug=&exclude=<tableId>` (note-2 #42). */
  OWNER_TABLE_SLUG_CHECK: '/owner/table-slug-check',
  TABLE_SCAN: (token: string) => `/t/${token}/scan`,
  // GAP 3: staff-reachable table list (take-orders) for real labels on Kitchen/Waiter boards.
  STAFF_BRANCH_TABLES: (branchId: string) => `/staff/branches/${branchId}/tables`,

  /* Customers section (sprint 019 F3) — phone-grouped guests who shared their details. The :phone
   * segment is URL-encoded by the caller (phones can contain '+'). */
  OWNER_CUSTOMERS: '/owner/customers',
  OWNER_CUSTOMER: (phone: string) => `/owner/customers/${encodeURIComponent(phone)}`,
  OWNER_CUSTOMER_ORDERS: (phone: string) => `/owner/customers/${encodeURIComponent(phone)}/orders`,
  OWNER_CUSTOMER_USUAL: (phone: string) => `/owner/customers/${encodeURIComponent(phone)}/usual`,
  OWNER_CUSTOMER_NOTES: (phone: string) => `/owner/customers/${encodeURIComponent(phone)}/notes`,
  OWNER_CUSTOMER_STAFF_NOTES: (phone: string) =>
    `/owner/customers/${encodeURIComponent(phone)}/staff-notes`,

  /* Referral partner app (sprint 019 F2, aud:partner). Public sign-up/login + authed dashboard/profile. */
  PARTNER_SIGNUP: '/partner/signup',
  PARTNER_LOGIN_START: '/partner/login/start',
  PARTNER_LOGIN_VERIFY: '/partner/login/verify',
  PARTNER_ME: '/partner/me',
  PARTNER_DASHBOARD: '/partner/dashboard',
  PARTNER_PROFILE: '/partner/profile',
  PARTNER_LOGO: '/partner/logo',
  PARTNER_CLOSE: '/partner/close',
  /* Partner security (Settings → Security): 2FA, login alerts, signed-in devices. */
  PARTNER_SECURITY: '/partner/security',
  PARTNER_2FA_ENROL: '/partner/security/2fa/enrol',
  PARTNER_2FA_VERIFY: '/partner/security/2fa/verify',
  PARTNER_2FA_DISABLE: '/partner/security/2fa/disable',
  PARTNER_LOGIN_ALERTS: '/partner/security/login-alerts',
  PARTNER_DEVICES: '/partner/security/devices',
  PARTNER_DEVICE: (id: string) => `/partner/security/devices/${id}`,
  PARTNER_DEVICES_SIGN_OUT_OTHERS: '/partner/security/devices/sign-out-others',
  /* Partner payouts (same rails as business). */
  PARTNER_PAYOUT_BALANCE: '/partner/payout-balance',
  PARTNER_PAYOUTS: '/partner/payouts',
  PARTNER_PAYOUT_ACCOUNTS: '/partner/payout-accounts',
  PARTNER_PAYOUT_ACCOUNT_DEFAULT: (id: string) => `/partner/payout-accounts/${id}/default`,
  PARTNER_RESOLVE_ACCOUNT: '/partner/resolve-account',
  PARTNER_PAYOUT_PIN: '/partner/payout-pin',
  PARTNER_AUTO_PAYOUT: '/partner/auto-payout',

  /** FLAG-14: presigned upload target; kind/contentType/filename in, uploadUrl+publicUrl out. */
  OWNER_UPLOADS: '/owner/uploads',

  /** #28: the dashboard setup card. GET returns the steps with live `done` + progress + a dismissed
   * flag (the backend owns which steps count, so the FE stops synthesizing them); POST dismisses. */
  OWNER_ONBOARDING: '/owner/onboarding',
  OWNER_ONBOARDING_DISMISS: '/owner/onboarding/dismiss',

  /* AI-Snap — menu extraction */
  OWNER_AISNAP_JOBS: '/owner/aisnap/jobs',
  OWNER_AISNAP_JOB: (id: string) => `/owner/aisnap/jobs/${id}`,
  OWNER_AISNAP_JOB_PUBLISH: (id: string) => `/owner/aisnap/jobs/${id}/publish`,
  OWNER_AISNAP_JOB_RETRY: (id: string) => `/owner/aisnap/jobs/${id}/retry`,
  /** C-05 draft photo sessions: add pages as they're taken, resume later, submit to read. */
  OWNER_AISNAP_DRAFTS: '/owner/aisnap/drafts',
  OWNER_AISNAP_DRAFT: (id: string) => `/owner/aisnap/drafts/${id}`,
  OWNER_AISNAP_DRAFT_PAGES: (id: string) => `/owner/aisnap/drafts/${id}/pages`,
  OWNER_AISNAP_DRAFT_PAGE: (id: string, index: number) => `/owner/aisnap/drafts/${id}/pages/${index}`,
  OWNER_AISNAP_DRAFT_ORDER: (id: string) => `/owner/aisnap/drafts/${id}/order`,
  OWNER_AISNAP_DRAFT_SUBMIT: (id: string) => `/owner/aisnap/drafts/${id}/submit`,

  /* Owner audit log (#14) + its PDF export (note-01 #11). POST enqueues a render job (202 + job id);
   * poll the export GET until status==='ready'. `?action=&since=&limit=` carry the same filters. */
  OWNER_AUDIT: '/owner/audit',
  OWNER_AUDIT_EXPORT: '/owner/audit/export',
  OWNER_AUDIT_EXPORTS: '/owner/audit/exports',
  OWNER_AUDIT_EXPORT_JOB: (id: string) => `/owner/audit/exports/${id}`,
  OWNER_AUDIT_EXPORT_CANCEL: (id: string) => `/owner/audit/exports/${id}/cancel`,

  /* Report — owner read-only roll-ups */
  OWNER_REPORTS_SUMMARY: '/owner/reports/summary',
  /** FLAG-21: period summary alongside the preceding equal-length window + signed % deltas. */
  OWNER_REPORTS_SUMMARY_COMPARE: '/owner/reports/summary/compare',
  OWNER_REPORTS_SALES: '/owner/reports/sales',
  /** FLAG-21: per-item sales breakdown, best-selling first (`?top=N` caps the list). Carries
   * `top`/`lowest` convenience pointers (null when there are no sales) for the dashboard tiles. */
  OWNER_REPORTS_SALES_ITEMS: '/owner/reports/sales/items',
  /** Avg kitchen prep time (ready_at − started_at) over ready tickets in the window; readyTickets=0
   * when there's no data yet, so the UI can show an honest "—" instead of a fabricated number. */
  OWNER_REPORTS_PREP_TIME: '/owner/reports/prep-time',
  /** FLAG-21: per-order itemized archive (header + subtotal/VAT/service/total per order). Sample
   * data only in dev — there is no real per-order itemized endpoint yet (honestly disclosed). */
  OWNER_REPORTS_ORDERS: '/owner/reports/orders',
  OWNER_REPORTS_PAYMENTS: '/owner/reports/payments',
  /** #18: itemized per-payment history (ref, order ref, method, amount, fee, status, time) — the real
   * "trace any sale back to a table" archive behind the Sales-by-order report. `?range=`, `?status=`. */
  OWNER_REPORTS_PAYMENTS_ITEMS: '/owner/reports/payments/items',
  OWNER_REPORTS_WAITER_CALLS: '/owner/reports/waiter-calls',
  /** FLAG-21: by-waiter + by-reason breakdown. */
  OWNER_REPORTS_WAITER_CALLS_BREAKDOWN: '/owner/reports/waiter-calls/breakdown',
  /** FLAG-21: individual waiter-call records (table, guest note, event timeline). Sample data only
   * in dev — there is no real per-call-record endpoint yet (honestly disclosed). */
  OWNER_REPORTS_WAITER_CALLS_REQUESTS: '/owner/reports/waiter-calls/requests',

  /* Report PDF export (note-01 #11) — POST enqueues a render job (202 + job id); the worker renders
   * a real PDF, stores it, and emails a link. Poll GET /exports/:id until status==='ready' for the
   * download URL. `?range=` carries the window, same as the read endpoints. */
  OWNER_REPORTS_SUMMARY_EXPORT: '/owner/reports/summary/export',
  OWNER_REPORTS_SALES_ITEMS_EXPORT_PDF: '/owner/reports/sales/items/export/pdf',
  OWNER_REPORTS_PAYMENTS_ITEMS_EXPORT_PDF: '/owner/reports/payments/items/export/pdf',
  OWNER_REPORTS_WAITER_CALLS_EXPORT: '/owner/reports/waiter-calls/export',
  OWNER_REPORTS_PREP_TIME_EXPORT: '/owner/reports/prep-time/export',
  OWNER_REPORTS_EXPORTS: '/owner/reports/exports',
  OWNER_REPORTS_EXPORT: (id: string) => `/owner/reports/exports/${id}`,
  OWNER_REPORTS_EXPORT_CANCEL: (id: string) => `/owner/reports/exports/${id}/cancel`,
} as const

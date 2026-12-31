/**
 * Mock fixtures for the owner **Settings** cluster: taxes, roles & permissions, and billing.
 *
 * Endpoints (relative to `/api/v1`, see `EP.*`):
 *   GET    /owner/taxes                 → TaxRuleView[]
 *   POST   /owner/taxes                 → TaxRuleView          (create)
 *   PATCH  /owner/taxes/:id             → TaxRuleView          (edit / pause-resume)
 *   DELETE /owner/taxes/:id             → {}                   (soft-delete → active:false)
 *   POST   /owner/taxes/preview         → TaxComputation       (server-computed example)
 *   GET    /owner/permissions           → { permissions: {key,label}[] }
 *   GET    /owner/roles                 → RoleView[]
 *   POST   /owner/roles                 → RoleView             (custom only)
 *   PATCH  /owner/roles/:id             → RoleView             (custom only; builtin/owner rejected)
 *   GET    /owner/billing               → BillingView
 *   GET    /owner/billing/invoices      → InvoiceView[]
 *   POST   /owner/billing/card/initiate → CardSetupView        (dev mock tokenizes synchronously)
 *   POST   /owner/billing/card          → BillingView          (store the synchronous authRef)
 *   POST   /owner/billing/pause         → BillingView
 *   POST   /owner/billing/cancel        → BillingView
 *   POST   /owner/billing/resume        → BillingView
 *
 * Shapes mirror frontend/src/features/owner/types/{settings,team,billing}.ts verbatim. Role ids match
 * the staff roster's roleIds in owner-business-and-team.ts (role_manager/cashier/kitchen/waiter).
 * Permission `key`s match the frontend's PermissionId catalogue so the role-editor matrix lights up.
 * Every list GET returns fresh copies so react-query re-renders after an in-place mutation.
 */

import type { Money } from '@servd/core'
import { mockError, registerMocks } from '../mock-registry'
import { MOCK_BRANCH_IDS } from './owner-business-and-team'

// ── Money helper (NGN, matches the app's wire shape) ────────────────────────────────────────────────
const ngn = (amountMinor: number): Money => ({
  amount: amountMinor,
  currency: '₦',
  currencyCode: 'NGN',
})

// ── Taxes ─────────────────────────────────────────────────────────────────────────────────────────

type TaxCalc = 'percent' | 'fixed'
type TaxChargeType = 'on_top' | 'included'
type TaxAppliesTo = 'all' | 'dine_in' | 'counter' | 'drinks'

interface TaxRuleView {
  id: string
  branchId: string | null
  name: string
  rateBps: number
  fixedMinor: number
  calc: TaxCalc
  type: TaxChargeType
  appliesTo: TaxAppliesTo
  active: boolean
  regNumber: string | null
  showOnReceipt: boolean
  version: number
}

interface TaxRuleInput {
  branchId?: string | null
  name: string
  rateBps: number
  fixedMinor: number
  calc: TaxCalc
  type: TaxChargeType
  appliesTo: TaxAppliesTo
  active: boolean
  regNumber?: string | null
  showOnReceipt: boolean
}

interface TaxLine {
  ruleId: string
  name: string
  type: TaxChargeType
  amount: Money
  showOnReceipt: boolean
}

interface TaxComputation {
  subtotal: Money
  lines: TaxLine[]
  taxTotal: Money
  total: Money
}

const TAXES: TaxRuleView[] = [
  {
    id: 'tax_vat_01',
    branchId: null,
    name: 'VAT',
    rateBps: 750, // 7.5%
    fixedMinor: 0,
    calc: 'percent',
    type: 'on_top',
    appliesTo: 'all',
    active: true,
    regNumber: 'TIN-2210-8841',
    showOnReceipt: true,
    version: 1,
  },
  {
    id: 'tax_consumption_02',
    branchId: null,
    name: 'Lagos consumption tax',
    rateBps: 500, // 5%
    fixedMinor: 0,
    calc: 'percent',
    type: 'on_top',
    appliesTo: 'dine_in',
    active: true,
    regNumber: null,
    showOnReceipt: true,
    version: 1,
  },
  {
    id: 'tax_service_03',
    branchId: MOCK_BRANCH_IDS.second,
    name: 'Service charge',
    rateBps: 0,
    fixedMinor: 20000, // ₦200 per order
    calc: 'fixed',
    type: 'on_top',
    appliesTo: 'all',
    active: false,
    regNumber: null,
    showOnReceipt: false,
    version: 2,
  },
]

let taxSeq = TAXES.length

function applyTaxInput(base: TaxRuleView | null, input: TaxRuleInput, id: string): TaxRuleView {
  return {
    id,
    branchId: input.branchId ?? null,
    name: input.name,
    rateBps: input.rateBps,
    fixedMinor: input.fixedMinor,
    calc: input.calc,
    type: input.type,
    appliesTo: input.appliesTo,
    active: input.active,
    regNumber: input.regNumber ?? null,
    showOnReceipt: input.showOnReceipt,
    version: (base?.version ?? 0) + 1,
  }
}

/** Compute an example tax line-up over a subtotal for the active, applicable, on-top rules. */
function computeTax(subtotalMinor: number, orderType: 'dine_in' | 'counter'): TaxComputation {
  const applicable = TAXES.filter(
    (t) =>
      t.active &&
      t.type === 'on_top' &&
      (t.appliesTo === 'all' || t.appliesTo === orderType),
  )
  const lineMinor = applicable.map((t) =>
    t.calc === 'percent' ? Math.round((subtotalMinor * t.rateBps) / 10000) : t.fixedMinor,
  )
  const lines: TaxLine[] = applicable.map((t, i) => ({
    ruleId: t.id,
    name: t.name,
    type: t.type,
    amount: ngn(lineMinor[i]!),
    showOnReceipt: t.showOnReceipt,
  }))
  const taxTotal = lineMinor.reduce((n, m) => n + m, 0)
  return {
    subtotal: ngn(subtotalMinor),
    lines,
    taxTotal: ngn(taxTotal),
    total: ngn(subtotalMinor + taxTotal),
  }
}

// ── Permissions & roles ─────────────────────────────────────────────────────────────────────────────

interface PermissionItem {
  key: string
  label: string
}

/** Flat catalogue; keys match the frontend PermissionId union exactly. */
const PERMISSIONS: PermissionItem[] = [
  { key: 'take-orders', label: 'Take orders' },
  { key: 'table-calls', label: 'Answer table calls' },
  { key: 'mark-served', label: 'Mark orders as served' },
  { key: 'edit-orders', label: 'Edit placed orders' },
  { key: 'cancel-orders', label: 'Cancel orders' },
  { key: 'collect-payments', label: 'Collect payments' },
  { key: 'print-bills', label: 'Print bills' },
  { key: 'issue-refunds', label: 'Issue refunds' },
  { key: 'sold-out', label: 'Mark dishes sold out' },
  { key: 'edit-menus', label: 'Edit menus and prices' },
  { key: 'manage-tables', label: 'Manage tables and QR codes' },
  { key: 'view-reports', label: 'View reports' },
  { key: 'manage-staff', label: 'Manage staff' },
  { key: 'manage-branches', label: 'Manage branches' },
]

const ALL_KEYS = PERMISSIONS.map((p) => p.key)

type RoleKind = 'owner' | 'builtin' | 'custom'

interface RoleView {
  id: string
  name: string
  kind: RoleKind
  permissions: string[]
  branchOnly: boolean
  /** Staff apps the role may sign in to (kitchen | waiter); [] for the owner. */
  apps: string[]
}

interface RoleInput {
  name: string
  permissions: string[]
  branchOnly: boolean
  apps?: string[]
}

const ROLES: RoleView[] = [
  { id: 'role_owner', name: 'Owner', kind: 'owner', permissions: ALL_KEYS, branchOnly: false, apps: [] },
  {
    id: 'role_manager',
    name: 'Manager',
    kind: 'builtin',
    permissions: ALL_KEYS.filter((k) => k !== 'manage-branches'),
    branchOnly: false,
    apps: ['kitchen', 'waiter'],
  },
  {
    id: 'role_cashier',
    name: 'Cashier',
    kind: 'builtin',
    permissions: ['collect-payments', 'print-bills', 'issue-refunds', 'view-reports'],
    branchOnly: true,
    apps: ['waiter'],
  },
  {
    id: 'role_kitchen',
    name: 'Kitchen',
    kind: 'builtin',
    permissions: ['take-orders', 'table-calls', 'mark-served', 'sold-out'],
    branchOnly: true,
    apps: ['kitchen'],
  },
  {
    id: 'role_waiter',
    name: 'Waiter',
    kind: 'builtin',
    permissions: ['take-orders', 'table-calls', 'mark-served'],
    branchOnly: true,
    apps: ['waiter'],
  },
  {
    id: 'role_supervisor_custom',
    name: 'Supervisor',
    kind: 'custom',
    permissions: ['take-orders', 'table-calls', 'mark-served', 'cancel-orders', 'collect-payments', 'view-reports'],
    branchOnly: true,
    apps: ['kitchen', 'waiter'],
  },
]

/** Mirrors the backend: omitted apps → default from permissions; an explicit empty list is a 422. */
function resolveApps(apps: string[] | undefined, perms: string[]): string[] {
  if (apps === undefined) return perms.includes('take-orders') ? ['kitchen', 'waiter'] : ['waiter']
  const out = [...new Set(apps.filter((a) => a === 'kitchen' || a === 'waiter'))].sort()
  if (out.length === 0) throw mockError({ status: 422, code: 'SV-VAL-ERR-0001', message: 'Pick at least one app.' })
  return out
}

let roleSeq = 0
const CUSTOM_ROLE_LIMIT = 20

// ── Billing ──────────────────────────────────────────────────────────────────────────────────────

type BillingCycle = 'monthly' | 'quarterly' | 'annual'
type SubscriptionStatus = 'trialing' | 'active' | 'past_due' | 'paused' | 'cancelled'

interface PlanView {
  id: string
  code: string
  name: string
  currency: string
  prices: Record<BillingCycle, Money>
  limits: Record<string, number>
  features: Record<string, boolean>
}

interface BillingView {
  subscriptionId: string
  status: SubscriptionStatus
  cycle: BillingCycle
  plan: PlanView
  price: Money
  provider: string
  hasCard: boolean
  trialEndsAt: string | null
  currentPeriodEnd: string | null
  pausedUntil: string | null
  cancelAtPeriodEnd: boolean
  failedCharges: number
  billingEmail: string | null
}

interface CardSetupView {
  hostedUrl: string
  reference: string
  authRef?: string
}

interface InvoiceView {
  id: string
  amount: Money
  status: string
  periodStart: string
  periodEnd: string
  pdfRef: string | null
  createdAt: string
}

// Mirrors the REAL `GET /plans` contract (backend subscription seed, migration 000007): only
// `{id, code, name, currency, prices, limits, features}` — no tagline/bullets (the plan picker derives
// those). Amounts are kobo; limits use -1 = unlimited. Keep this identical in shape to prod so the mock
// can never mask a field the backend doesn't send.
const PLANS: PlanView[] = [
  {
    id: 'plan_starter',
    code: 'starter',
    name: 'Starter',
    currency: 'NGN',
    prices: { monthly: ngn(1000000), quarterly: ngn(3000000), annual: ngn(10000000) },
    limits: { custom_roles: 0, kitchens: 1, waiters: 2 },
    features: { ai_snap: true, csv_export: false, priority_support: false, refund_approvals: false, splits: false },
  },
  {
    id: 'plan_pro',
    code: 'pro',
    name: 'Pro',
    currency: 'NGN',
    prices: { monthly: ngn(1500000), quarterly: ngn(4500000), annual: ngn(15000000) },
    limits: { custom_roles: 2, kitchens: 2, waiters: 4 },
    features: { ai_snap: true, csv_export: true, priority_support: false, refund_approvals: true, splits: true },
  },
  {
    id: 'plan_business',
    code: 'business',
    name: 'Business',
    currency: 'NGN',
    prices: { monthly: ngn(2500000), quarterly: ngn(7500000), annual: ngn(25000000) },
    limits: { custom_roles: -1, kitchens: -1, waiters: -1 },
    features: { ai_snap: true, csv_export: true, priority_support: true, refund_approvals: true, splits: true },
  },
]

const PLAN_PRO = PLANS[1]!

let BILLING: BillingView = {
  subscriptionId: 'sub_servd_demo_01',
  status: 'active',
  cycle: 'annual',
  plan: PLAN_PRO,
  price: ngn(15000000),
  provider: 'Payshiga',
  hasCard: true,
  trialEndsAt: null,
  currentPeriodEnd: '2027-01-14T00:00:00.000Z',
  pausedUntil: null,
  cancelAtPeriodEnd: false,
  failedCharges: 0,
  billingEmail: 'billing@servd-demo.test',
}

const INVOICES: InvoiceView[] = [
  { id: 'inv_2612', amount: ngn(15000000), status: 'paid', periodStart: '2026-12-14T00:00:00.000Z', periodEnd: '2027-12-14T00:00:00.000Z', pdfRef: null, createdAt: '2026-12-14T00:05:00.000Z' },
  { id: 'inv_2525', amount: ngn(10000000), status: 'paid', periodStart: '2025-12-14T00:00:00.000Z', periodEnd: '2026-12-14T00:00:00.000Z', pdfRef: null, createdAt: '2025-12-14T00:05:00.000Z' },
]

// ── Handlers ─────────────────────────────────────────────────────────────────────────────────────

registerMocks([
  // Taxes
  {
    method: 'GET',
    pattern: '/owner/taxes',
    handler: (): TaxRuleView[] => TAXES.map((t) => ({ ...t })),
  },
  {
    method: 'POST',
    pattern: '/owner/taxes',
    handler: ({ body }): TaxRuleView => {
      const input = body as TaxRuleInput
      if (!input?.name?.trim()) throw mockError({ status: 422, code: 'SV-VAL-ERR-0001', message: 'A tax name is required.' })
      taxSeq += 1
      const created = applyTaxInput(null, input, `tax_new_${taxSeq}`)
      TAXES.push(created)
      return { ...created }
    },
  },
  {
    method: 'POST',
    pattern: '/owner/taxes/preview',
    handler: ({ body }): TaxComputation => {
      const input = (body ?? {}) as { subtotalMinor?: number; orderType?: 'dine_in' | 'counter' }
      return computeTax(input.subtotalMinor ?? 500000, input.orderType ?? 'dine_in')
    },
  },
  {
    method: 'PATCH',
    pattern: '/owner/taxes/:id',
    handler: ({ params, body }): TaxRuleView => {
      const idx = TAXES.findIndex((t) => t.id === params.id)
      if (idx === -1) throw mockError({ status: 404, code: 'SV-TAX-ERR-0404', message: 'Tax not found.' })
      const updated = applyTaxInput(TAXES[idx]!, body as TaxRuleInput, params.id!)
      TAXES[idx] = updated
      return { ...updated }
    },
  },
  {
    method: 'DELETE',
    pattern: '/owner/taxes/:id',
    handler: ({ params }): Record<string, never> => {
      const idx = TAXES.findIndex((t) => t.id === params.id)
      if (idx !== -1) TAXES[idx] = { ...TAXES[idx]!, active: false, version: TAXES[idx]!.version + 1 }
      return {}
    },
  },

  // Permissions & roles
  {
    method: 'GET',
    pattern: '/owner/permissions',
    handler: (): { permissions: PermissionItem[] } => ({ permissions: PERMISSIONS.map((p) => ({ ...p })) }),
  },
  {
    method: 'GET',
    pattern: '/owner/roles',
    handler: (): RoleView[] => ROLES.map((r) => ({ ...r, permissions: [...r.permissions] })),
  },
  {
    method: 'POST',
    pattern: '/owner/roles',
    handler: ({ body }): RoleView => {
      const input = body as RoleInput
      if (!input?.name?.trim()) throw mockError({ status: 422, code: 'SV-VAL-ERR-0001', message: 'A role name is required.' })
      if (ROLES.filter((r) => r.kind === 'custom').length >= CUSTOM_ROLE_LIMIT) {
        throw mockError({ status: 422, code: 'SV-AUTH-ERR-0110', message: `You can create up to ${CUSTOM_ROLE_LIMIT} custom roles.` })
      }
      roleSeq += 1
      const created: RoleView = {
        id: `role_custom_${roleSeq}`,
        name: input.name.trim(),
        kind: 'custom',
        permissions: [...input.permissions],
        branchOnly: input.branchOnly,
        apps: resolveApps(input.apps, input.permissions),
      }
      ROLES.push(created)
      return { ...created, permissions: [...created.permissions], apps: [...created.apps] }
    },
  },
  {
    method: 'PATCH',
    pattern: '/owner/roles/:id',
    handler: ({ params, body }): RoleView => {
      const idx = ROLES.findIndex((r) => r.id === params.id)
      if (idx === -1) throw mockError({ status: 404, code: 'SV-AUTH-ERR-0404', message: 'Role not found.' })
      if (ROLES[idx]!.kind !== 'custom') {
        throw mockError({ status: 422, code: 'SV-AUTH-ERR-0110', message: 'Built-in roles cannot be edited.' })
      }
      const input = body as RoleInput
      const updated: RoleView = {
        ...ROLES[idx]!,
        name: input.name.trim(),
        permissions: [...input.permissions],
        branchOnly: input.branchOnly,
        apps: input.apps === undefined ? ROLES[idx]!.apps : resolveApps(input.apps, input.permissions),
      }
      ROLES[idx] = updated
      return { ...updated, permissions: [...updated.permissions], apps: [...updated.apps] }
    },
  },

  // Billing
  {
    method: 'GET',
    pattern: '/owner/billing',
    handler: (): BillingView => ({ ...BILLING }),
  },
  {
    method: 'GET',
    pattern: '/owner/billing/invoices',
    handler: (): InvoiceView[] => INVOICES.map((i) => ({ ...i })),
  },
  {
    method: 'POST',
    pattern: '/owner/billing/card/initiate',
    // Dev mock tokenizes synchronously: authRef comes straight back, so no hosted page is launched.
    handler: (): CardSetupView => ({
      hostedUrl: 'mock://billing/card',
      reference: `card_ref_${Date.now()}`,
      authRef: `auth_${Date.now()}`,
    }),
  },
  {
    method: 'POST',
    pattern: '/owner/billing/card',
    handler: (): BillingView => {
      BILLING = { ...BILLING, hasCard: true }
      return { ...BILLING }
    },
  },
  {
    method: 'POST',
    pattern: '/owner/billing/pause',
    handler: ({ body }): BillingView => {
      const months = ((body ?? {}) as { months?: number }).months ?? 3
      const until = new Date()
      until.setMonth(until.getMonth() + months)
      BILLING = { ...BILLING, status: 'paused', pausedUntil: until.toISOString() }
      return { ...BILLING }
    },
  },
  {
    method: 'POST',
    pattern: '/owner/billing/cancel',
    handler: (): BillingView => {
      BILLING = { ...BILLING, cancelAtPeriodEnd: true }
      return { ...BILLING }
    },
  },
  {
    method: 'POST',
    pattern: '/owner/billing/resume',
    handler: (): BillingView => {
      BILLING = { ...BILLING, status: 'active', pausedUntil: null, cancelAtPeriodEnd: false }
      return { ...BILLING }
    },
  },

  // Plans
  {
    method: 'GET',
    pattern: '/plans',
    handler: (): PlanView[] => PLANS.map((p) => ({ ...p })),
  },
  {
    method: 'POST',
    pattern: '/owner/billing/plan',
    handler: ({ body }): BillingView => {
      const input = (body ?? {}) as { planCode?: string; cycle?: BillingCycle }
      const plan = PLANS.find((p) => p.code === input.planCode) ?? BILLING.plan
      const cycle = input.cycle ?? BILLING.cycle
      BILLING = {
        ...BILLING,
        plan,
        cycle,
        price: plan.prices[cycle],
        status: 'active',
        cancelAtPeriodEnd: false,
        pausedUntil: null,
      }
      return { ...BILLING }
    },
  },
])

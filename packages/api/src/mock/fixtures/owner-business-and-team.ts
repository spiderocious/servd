/**
 * Mock fixtures for the owner **business profile**, **team** and **branches** reads.
 *
 * Endpoints (relative to `/api/v1`, see `EP.*`). All GET:
 *   GET /owner/business/profile   (EP.OWNER_BUSINESS_PROFILE)  → BusinessView
 *   GET /owner/staff              (EP.OWNER_STAFF)              → StaffView[]
 *   GET /owner/business/branches  (EP.OWNER_BUSINESS_BRANCHES)  → BranchView[]
 *
 * Note on the branch list: the task asked about a `GET /owner/branches`, but EP defines no such
 * route and the old `frontend/` has no `useBranch` hook; the real branch-list endpoint is
 * `EP.OWNER_BUSINESS_BRANCHES` ('/owner/business/branches'), so that's what's mocked here.
 *
 * Shape sources mirrored exactly (re-declared locally — these view types are NOT in `@servd/core`;
 * only `Money` would come from core, and none of these shapes use it):
 *   - BusinessView, BranchView: frontend/src/features/owner/types/settings.ts
 *   - StaffView: frontend/src/features/owner/types/team.ts
 *
 * Data: one business ('Your restaurant', NGN), one 'Main branch' in Lagos (default) plus a second
 * branch, and a 4-person staff roster (Manager, Cashier, Kitchen, Waiter) with realistic Nigerian
 * names + emails. The business's own owner is excluded from the roster, matching GET /owner/staff.
 */

import { mockError, registerMocks } from '../mock-registry'

// ── View types ───────────────────────────────────────────────────────────────────────────────────

// mirror frontend/src/features/owner/types/settings.ts (BusinessView, BranchView) verbatim
interface BusinessView {
  id: string
  name: string
  slug: string
  type: string | null
  status: string
  timezone: string
  currency: string
  logoUrl: string | null
  createdAt: string
}

/** Setup checklist (GET /owner/onboarding). `done` is derived from the mock state the same way the
 * backend derives it: logo → BUSINESS.logoUrl set; menu/tables/staff → those lists are non-empty. */
interface OnboardingStep {
  id: string
  done: boolean
}
interface OnboardingView {
  steps: OnboardingStep[]
  completedCount: number
  total: number
  dismissed: boolean
}

interface BranchView {
  id: string
  businessId: string
  name: string
  address: string | null
  state: string | null
  lga: string | null
  isDefault: boolean
  status: string
  createdAt: string
}

// mirror frontend/src/features/owner/types/team.ts (StaffView) verbatim
interface StaffView {
  id: string
  businessId: string
  name: string
  email: string | null
  phone: string | null
  status: string
  roleId: string | null
  permissions: string[]
  homeBranchId: string | null
  createdAt: string
}

// ── Seed ids ──────────────────────────────────────────────────────────────────────────────────────

const BUSINESS_ID = 'biz_servd_demo_01'
const MAIN_BRANCH_ID = 'br_victoria_island_01'
const SECOND_BRANCH_ID = 'br_lekki_phase1_02'

// ── Business profile (mutable: PATCH updates it in place) ──────────────────────────────────────────

let BUSINESS: BusinessView = {
  id: BUSINESS_ID,
  name: 'The Peppersoup Villa',
  slug: 'the-peppersoup-villa',
  type: 'restaurant',
  status: 'active',
  timezone: 'Africa/Lagos',
  currency: 'NGN',
  // No logo by default — so the setup checklist's "logo" step shows UNticked until one is uploaded
  // (note-2 task 11: proves the fix — a fresh business has no logo, the step reflects that).
  logoUrl: null,
  createdAt: '2026-10-01T08:00:00.000Z',
}

/** Whether the owner has dismissed the dashboard setup card (POST /owner/onboarding/dismiss). */
let ONBOARDING_DISMISSED = false

/** Shared so other fixtures (taxes/billing) can read the business id/name/currency. */
export const MOCK_BUSINESS_ID = BUSINESS_ID
export const MOCK_BRANCH_IDS = { main: MAIN_BRANCH_ID, second: SECOND_BRANCH_ID }

// ── Settings blob (opaque jsonb the owner app owns; PUT replaces, GET returns a fresh copy) ─────────

interface SettingsView {
  businessId: string
  settings: Record<string, unknown>
  updatedAt: string
}

let SETTINGS: SettingsView = {
  businessId: BUSINESS_ID,
  settings: {},
  updatedAt: '2026-12-10T12:00:00.000Z',
}

// ── Branches ──────────────────────────────────────────────────────────────────────────────────────

const BRANCHES: BranchView[] = [
  {
    id: MAIN_BRANCH_ID,
    businessId: BUSINESS_ID,
    name: 'Main branch',
    address: '14 Adeola Odeku Street',
    state: 'Lagos',
    lga: 'Eti-Osa',
    isDefault: true,
    status: 'active',
    createdAt: '2026-10-01T08:05:00.000Z',
  },
  {
    id: SECOND_BRANCH_ID,
    businessId: BUSINESS_ID,
    name: 'Lekki Phase 1',
    address: '3 Admiralty Way',
    state: 'Lagos',
    lga: 'Eti-Osa',
    isDefault: false,
    status: 'active',
    createdAt: '2026-11-18T10:30:00.000Z',
  },
]

// ── Staff roster (owner excluded, per GET /owner/staff) ──────────────────────────────────────────

const STAFF: StaffView[] = [
  {
    id: 'st_chidinma_01',
    businessId: BUSINESS_ID,
    name: 'Chidinma Okonkwo',
    email: 'chidinma.okonkwo@your-restaurant.ng',
    phone: '+2348031234567',
    status: 'active',
    roleId: 'role_manager',
    permissions: ['orders.view', 'orders.manage', 'menu.manage', 'reports.view', 'team.manage'],
    homeBranchId: MAIN_BRANCH_ID,
    createdAt: '2026-10-02T09:00:00.000Z',
  },
  {
    id: 'st_emeka_02',
    businessId: BUSINESS_ID,
    name: 'Emeka Nwosu',
    email: 'emeka.nwosu@your-restaurant.ng',
    phone: '+2347089876543',
    status: 'active',
    roleId: 'role_cashier',
    permissions: ['orders.view', 'payments.charge', 'payments.cash'],
    homeBranchId: MAIN_BRANCH_ID,
    createdAt: '2026-10-05T11:15:00.000Z',
  },
  {
    id: 'st_funmilayo_03',
    businessId: BUSINESS_ID,
    name: 'Funmilayo Adeyemi',
    email: 'funmilayo.adeyemi@your-restaurant.ng',
    phone: '+2348127654321',
    status: 'active',
    roleId: 'role_kitchen',
    permissions: ['kitchen.view', 'kitchen.bump', 'menu.availability'],
    homeBranchId: MAIN_BRANCH_ID,
    createdAt: '2026-10-11T08:45:00.000Z',
  },
  {
    id: 'st_ibrahim_04',
    businessId: BUSINESS_ID,
    name: 'Ibrahim Danladi',
    email: 'ibrahim.danladi@your-restaurant.ng',
    phone: '+2349012345678',
    status: 'invited',
    roleId: 'role_waiter',
    permissions: ['orders.view', 'calls.handle'],
    homeBranchId: SECOND_BRANCH_ID,
    createdAt: '2026-12-15T16:20:00.000Z',
  },
]

// ── Handlers ─────────────────────────────────────────────────────────────────────────────────────

let staffSeq = STAFF.length

registerMocks([
  {
    method: 'GET',
    pattern: '/owner/business/profile',
    // Fresh copy so react-query re-renders after a PATCH mutates BUSINESS.
    handler: (): BusinessView => ({ ...BUSINESS }),
  },
  {
    method: 'PATCH',
    pattern: '/owner/business/profile',
    handler: ({ body }): BusinessView => {
      const input = (body ?? {}) as Partial<
        Pick<BusinessView, 'name' | 'type' | 'timezone' | 'logoUrl'>
      >
      BUSINESS = {
        ...BUSINESS,
        name: input.name ?? BUSINESS.name,
        type: input.type === undefined ? BUSINESS.type : input.type,
        timezone: input.timezone ?? BUSINESS.timezone,
        // logoUrl is round-tripped by the Profile form (null = remove); only overwrite when present.
        logoUrl: input.logoUrl === undefined ? BUSINESS.logoUrl : input.logoUrl,
      }
      return { ...BUSINESS }
    },
  },
  {
    method: 'GET',
    pattern: '/owner/business/branches',
    handler: (): BranchView[] => BRANCHES.map((b) => ({ ...b })),
  },
  {
    method: 'GET',
    pattern: '/owner/business/settings',
    handler: (): SettingsView => ({ ...SETTINGS, settings: { ...SETTINGS.settings } }),
  },
  {
    method: 'PUT',
    pattern: '/owner/business/settings',
    handler: ({ body }): SettingsView => {
      SETTINGS = {
        ...SETTINGS,
        settings: { ...((body ?? {}) as Record<string, unknown>) },
        updatedAt: new Date().toISOString(),
      }
      return { ...SETTINGS, settings: { ...SETTINGS.settings } }
    },
  },
  {
    method: 'GET',
    pattern: '/owner/staff',
    handler: (): StaffView[] => STAFF.map((s) => ({ ...s })),
  },
  {
    method: 'POST',
    pattern: '/owner/staff',
    handler: ({ body }): StaffView => {
      const input = (body ?? {}) as {
        name?: string
        email?: string
        phone?: string
        roleId?: string
        homeBranchId?: string
      }
      if (!input.email || !/^\S+@\S+\.\S+$/.test(input.email)) {
        throw mockError({ status: 422, code: 'SV-AUTH-ERR-0108', message: 'A valid email is required.' })
      }
      if (STAFF.some((s) => s.email?.toLowerCase() === input.email!.toLowerCase())) {
        throw mockError({ status: 409, code: 'SV-AUTH-ERR-0108', message: 'That email already belongs to a member of staff.' })
      }
      staffSeq += 1
      const created: StaffView = {
        id: `st_new_${staffSeq}`,
        businessId: BUSINESS_ID,
        name: input.name ?? 'New teammate',
        email: input.email,
        phone: input.phone ?? null,
        status: 'invited',
        roleId: input.roleId ?? null,
        permissions: [],
        homeBranchId: input.homeBranchId ?? null,
        createdAt: new Date().toISOString(),
      }
      STAFF.push(created)
      return { ...created }
    },
  },
  {
    method: 'GET',
    pattern: '/owner/onboarding',
    // Derived the same way the backend derives it: logo → BUSINESS.logoUrl set; menu/tables/staff →
    // those exist. The demo business is populated (menu/tables/staff seeded), so only the logo step is
    // outstanding until one is uploaded — which is what proves note-2 task 11's fix in mock mode.
    handler: (): OnboardingView => {
      const steps: OnboardingStep[] = [
        { id: 'logo', done: BUSINESS.logoUrl != null },
        { id: 'menu', done: true },
        { id: 'tables', done: true },
        { id: 'staff', done: STAFF.length > 0 },
      ]
      return {
        steps,
        completedCount: steps.filter((s) => s.done).length,
        total: steps.length,
        dismissed: ONBOARDING_DISMISSED,
      }
    },
  },
  {
    method: 'POST',
    pattern: '/owner/onboarding/dismiss',
    handler: (): OnboardingView => {
      ONBOARDING_DISMISSED = true
      const steps: OnboardingStep[] = [
        { id: 'logo', done: BUSINESS.logoUrl != null },
        { id: 'menu', done: true },
        { id: 'tables', done: true },
        { id: 'staff', done: STAFF.length > 0 },
      ]
      return {
        steps,
        completedCount: steps.filter((s) => s.done).length,
        total: steps.length,
        dismissed: true,
      }
    },
  },
])

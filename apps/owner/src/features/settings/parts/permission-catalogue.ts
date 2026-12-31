import {
  AlertCircle,
  Banknote,
  BarChart2,
  Bell,
  ClipboardList,
  QrCode,
  Receipt,
  Settings,
  Store,
  Users,
  Utensils,
  Wallet,
} from '@icons'
import { CATALOGUE } from '@servd/cosmos'
import type { PermKey } from '@servd/cosmos'
import type { RoleView } from '../types/team'

/** A permission key from the Cosmos catalogue (generated from the backend; the contract). */
export type PermissionId = PermKey

export interface PermissionGroup {
  id: string
  name: string
  permissions: { id: PermissionId; name: string; description: string }[]
}

/** Which catalogue kinds an owner can hand out through a role (the rest are automatic: sign-in rules,
 * the person's own account, plan features/limits, standing). */
const ASSIGNABLE_KINDS = new Set(['act', 'view', 'export', 'field', 'gate'])
/** Domains that belong to other realms (operators, partners, guests) or are not role-assignable. */
const OTHER_REALMS = new Set(['admin', 'plat', 'partner', 'guest', 'public', 'system', 'standing', 'onboarding', 'ent', 'legal', 'billing_internal'])

const GROUP_NAME: Record<string, string> = {
  nav: 'Menus and navigation', dashboard: 'Home', order: 'Orders', orders: 'Orders', session: 'Table sessions',
  call: 'Table calls', kitchen: 'Kitchen', ticket: 'Kitchen tickets', station: 'Kitchen stations', menu: 'Menus',
  table: 'Tables and QR codes', customer: 'Customers', customers: 'Customers', payment: 'Payments',
  finance: 'Finance', report: 'Reports', settings: 'Settings tabs', org: 'Restaurant settings', tax: 'Taxes',
  team: 'Team, roles and access', audit: 'Audit log', aisnap: 'AI-Snap', upload: 'Uploads', support: 'Support',
  billing: 'Plan and billing', waiter: 'Waiter app', shift: 'Shifts', app: 'App access', realtime: 'Live updates', list: 'Lists',
}

const KIND_HINT: Record<string, string> = {
  act: 'Can do this', view: 'Can see this', export: 'Can export this', field: 'Can see this detail', gate: 'Can open this',
}

const byDomain = new Map<string, PermissionGroup>()
for (const key of Object.keys(CATALOGUE) as PermKey[]) {
  const p = CATALOGUE[key]
  if (!p.grantable || p.baseline || !ASSIGNABLE_KINDS.has(p.kind) || OTHER_REALMS.has(p.domain)) continue
  if (p.apps.length > 0 && p.apps.every((a) => a === 'admin' || a === 'partner' || a === 'guest' || a === 'accounts')) continue
  const gid = GROUP_NAME[p.domain] ?? p.domain
  let g = byDomain.get(gid)
  if (!g) {
    g = { id: gid, name: gid, permissions: [] }
    byDomain.set(gid, g)
  }
  g.permissions.push({ id: key, name: p.label, description: KIND_HINT[p.kind] ?? '' })
}

export const PERMISSION_GROUPS: PermissionGroup[] = [...byDomain.values()]

type IconComponent = typeof ClipboardList

const DOMAIN_ICON: Record<string, IconComponent> = {
  'Orders': ClipboardList, 'Table calls': Bell, 'Payments': Banknote, 'Finance': Wallet, 'Menus': Utensils,
  'Tables and QR codes': QrCode, 'Reports': BarChart2, 'Team, roles and access': Users, 'Restaurant settings': Store,
  'Settings tabs': Settings, 'Taxes': Receipt, 'Kitchen': AlertCircle,
}

/** Icon per permission, by its group (falls back to a neutral one). */
export function permissionIcon(id: string): IconComponent {
  const g = PERMISSION_GROUPS.find((x) => x.permissions.some((p) => p.id === id))
  return (g && DOMAIN_ICON[g.name]) || Settings
}

export const ALL_PERMISSIONS: PermissionId[] = PERMISSION_GROUPS.flatMap((g) => g.permissions.map((p) => p.id))

export const TOTAL_PERMISSIONS = ALL_PERMISSIONS.length

export const PERMISSION_NAME = Object.fromEntries(
  PERMISSION_GROUPS.flatMap((g) => g.permissions.map((p) => [p.id, p.name])),
) as Record<PermissionId, string>

/** Built-in descriptions are shown for the seeded roles only, keyed by name (the wire has no
 * description field). Custom roles have none. */
const BUILTIN_DESCRIPTIONS: Record<string, string> = {
  Owner: 'Full access to everything, including billing, payouts and deleting the restaurant.',
  Manager: 'Everything except money and access.',
  Cashier: 'Payments, bills, refunds and reports.',
  Kitchen: 'Kitchen display, ticket status and marking dishes sold out.',
  Waiter: 'Table calls, taking orders and serving them.',
}

export function roleDescription(role: RoleView): string | null {
  return BUILTIN_DESCRIPTIONS[role.name] ?? null
}

/** A flat per-business cap (the backend's maxRoles default); used only to gray out "Create a
 * custom role" before a request that would fail anyway. */
export const CUSTOM_ROLE_LIMIT = 20

export const roleName = (roles: RoleView[], id: string | null) =>
  roles.find((r) => r.id === id)?.name ?? '—'

export const peopleLabel = (n: number) =>
  n === 0 ? 'No one yet' : n === 1 ? '1 person' : `${n} people`

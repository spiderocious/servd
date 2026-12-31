import {
  AlertCircle,
  Banknote,
  BarChart2,
  Bell,
  Check,
  ClipboardList,
  PenLine,
  QrCode,
  Receipt,
  Store,
  Users,
  Utensils,
  Wallet,
  XCircle,
} from '@icons'
import type { RoleView } from '../types/team'

/** The permission catalogue — grouping is presentational (the wire catalogue is flat). The ids here
 * must match the `key`s returned by GET /owner/permissions and stored on `role.permissions`. */
export type PermissionId =
  | 'take-orders'
  | 'table-calls'
  | 'mark-served'
  | 'edit-orders'
  | 'cancel-orders'
  | 'collect-payments'
  | 'print-bills'
  | 'issue-refunds'
  | 'sold-out'
  | 'edit-menus'
  | 'manage-tables'
  | 'view-reports'
  | 'manage-staff'
  | 'manage-branches'

export interface PermissionGroup {
  id: string
  name: string
  permissions: { id: PermissionId; name: string; description: string }[]
}

export const PERMISSION_GROUPS: PermissionGroup[] = [
  {
    id: 'floor',
    name: 'Floor and orders',
    permissions: [
      { id: 'take-orders', name: 'Take orders', description: 'Place orders for any table in their branch' },
      { id: 'table-calls', name: 'Answer table calls', description: 'Accept, pass and mark guest calls as done' },
      { id: 'mark-served', name: 'Mark orders as served', description: 'Close orders once food reaches the table' },
      { id: 'edit-orders', name: 'Edit placed orders', description: 'Change items after the kitchen has the ticket' },
      { id: 'cancel-orders', name: 'Cancel orders', description: 'Cancel an order and send it back to the kitchen' },
    ],
  },
  {
    id: 'payments',
    name: 'Payments',
    permissions: [
      { id: 'collect-payments', name: 'Collect payments', description: 'Record cash and confirm transfers at the table' },
      { id: 'print-bills', name: 'Print bills', description: 'Print or share the bill with guests' },
      { id: 'issue-refunds', name: 'Issue refunds', description: 'Refund a paid order, fully or in part' },
    ],
  },
  {
    id: 'menus',
    name: 'Menus and tables',
    permissions: [
      { id: 'sold-out', name: 'Mark dishes sold out', description: 'Hide a dish for the rest of the day' },
      { id: 'edit-menus', name: 'Edit menus and prices', description: 'Add, change or remove dishes and add-ons' },
      { id: 'manage-tables', name: 'Manage tables and QR codes', description: 'Create tables, pause ordering and print codes' },
    ],
  },
  {
    id: 'reports',
    name: 'Reports and settings',
    permissions: [
      { id: 'view-reports', name: 'View reports', description: 'See sales, waiter calls and payment reports' },
      { id: 'manage-staff', name: 'Manage staff', description: "Invite, deactivate and change people's roles" },
      { id: 'manage-branches', name: 'Manage branches', description: 'Add branches and change branch details' },
    ],
  },
]

type IconComponent = typeof ClipboardList

export const PERMISSION_ICON: Record<PermissionId, IconComponent> = {
  'take-orders': ClipboardList,
  'table-calls': Bell,
  'mark-served': Check,
  'edit-orders': PenLine,
  'cancel-orders': XCircle,
  'collect-payments': Banknote,
  'print-bills': Receipt,
  'issue-refunds': Wallet,
  'sold-out': AlertCircle,
  'edit-menus': Utensils,
  'manage-tables': QrCode,
  'view-reports': BarChart2,
  'manage-staff': Users,
  'manage-branches': Store,
}

export const ALL_PERMISSIONS: PermissionId[] = PERMISSION_GROUPS.flatMap((g) =>
  g.permissions.map((p) => p.id),
)

export const TOTAL_PERMISSIONS = ALL_PERMISSIONS.length

export const PERMISSION_NAME = Object.fromEntries(
  PERMISSION_GROUPS.flatMap((g) => g.permissions.map((p) => [p.id, p.name])),
) as Record<PermissionId, string>

/** Built-in descriptions are shown for the seeded roles only, keyed by name (the wire has no
 * description field). Custom roles have none. */
const BUILTIN_DESCRIPTIONS: Record<string, string> = {
  Owner: 'Full access to everything, including billing, payouts and deleting the restaurant.',
  Manager: 'Everything except managing branches.',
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

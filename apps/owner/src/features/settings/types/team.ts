/** `GET /owner/permissions` entry (flat catalogue; grouping is presentational — see PERMISSION_GROUPS). */
export interface PermissionItem {
  key: string
  label: string
  kind: string
  domain: string
  apps: string[]
  effect: string
  grantable: boolean
  baseline: boolean
  codeNo: number
  requires?: string
}

/** `role.kind`: `owner` is the single immutable full-access role; `builtin` are the four seeded
 * presets (also immutable server-side); `custom` is anything the owner creates. */
export type RoleKind = 'owner' | 'builtin' | 'custom'

/** A staff app a role can be allowed into. (Owner/admin are audiences of their own, not role-selectable.) */
export type StaffApp = 'kitchen' | 'waiter'

export interface RoleView {
  id: string
  name: string
  kind: RoleKind
  permissions: string[]
  branchOnly: boolean
  /** Which staff apps this role may sign in to; `[]` for the owner role. */
  apps: StaffApp[]
}

/** `POST/PATCH /owner/roles[/:id]` body — creates or edits a custom role only. */
export interface RoleInput {
  name: string
  permissions: string[]
  branchOnly: boolean
  /** Omit to keep a role's apps on update / get the permission-based default on create. */
  apps?: StaffApp[]
}

/** `GET/POST /owner/staff` — safe projection of a user row. The owner is excluded from the roster. */
export interface StaffView {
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
  /** Cosmos: every role this person holds (D22-1), their one-off extras and removals (D22-3), and the
   * note shown to them if their access is paused (D22-15). */
  roleIds: string[]
  extras: string[]
  removals: string[]
  statusNote: string | null
}

/** `PATCH /owner/staff/:id` — only the fields sent are changed; a list replaces the stored one. */
export interface StaffPatch {
  roleId?: string
  roleIds?: string[]
  extras?: string[]
  removals?: string[]
  active?: boolean
  note?: string
  name?: string
  phone?: string
  homeBranchId?: string
  branchIds?: string[]
}

/** `POST /owner/staff` body — login is OTP-by-email so creating the user IS the invite; `email` is
 * always required. `pin` optionally layers a shared-device passcode on top of OTP. */
export interface StaffInput {
  name: string
  email: string
  phone?: string
  roleId: string
  homeBranchId?: string
  pin?: string
}

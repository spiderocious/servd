/** `GET /owner/permissions` entry (flat catalogue; grouping is presentational — see PERMISSION_GROUPS). */
export interface PermissionItem {
  key: string
  label: string
}

/** `role.kind`: `owner` is the single immutable full-access role; `builtin` are the four seeded
 * presets (also immutable server-side); `custom` is anything the owner creates. */
export type RoleKind = 'owner' | 'builtin' | 'custom'

export interface RoleView {
  id: string
  name: string
  kind: RoleKind
  permissions: string[]
  branchOnly: boolean
}

/** `POST/PATCH /owner/roles[/:id]` body — creates or edits a custom role only. */
export interface RoleInput {
  name: string
  permissions: string[]
  branchOnly: boolean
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

/** Tables & QR domain types. Ported verbatim from the old
 * `frontend/src/features/owner/types/tables.ts`. Owned by the tables feature. */

export interface OwnerTable {
  id: string
  branchId: string
  areaId: string | null
  label: string
  /** Short code, e.g. "T1". */
  tag?: string | null
  /** Free text, e.g. "Window seat". */
  note?: string | null
  seats: number
  status: 'active' | 'paused'
  createdAt: string
  qrUrl?: string
  scansToday?: number
  /** Only on GET /owner/tables/:id (single table); omitted on the list view. */
  menuGroupIds?: string[]
}

export interface OwnerArea {
  id: string
  branchId: string
  name: string
  sortOrder: number
  tableCount?: number
}

/** A branch of the business. A new business auto-creates one branch ("Main", isDefault); the table
 * create form resolves the default/sole branch from the branches list to satisfy the backend's
 * required `branchId`. */
export interface OwnerBranch {
  id: string
  name: string
  isDefault: boolean
}

export interface TableQrInfo {
  tableId: string
  label: string
  token: string
  url: string
}

export interface TableInput {
  branchId: string
  areaId: string | null
  label: string
  tag?: string | null
  note?: string | null
  seats: number
}

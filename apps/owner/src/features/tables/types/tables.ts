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
  /** The table's live open session (guests seated), null when free. */
  occupancy?: { sessionId: string; seatedCount: number | null; openedAt: string } | null
  /** Only on GET /owner/tables/:id (single table); omitted on the list view. */
  menuGroupIds?: string[]
  /** note-2 #42: the readable short-link code printed under the QR; null = only the random QR code. */
  slug?: string | null
  /** How the QR is rendered for guests. Always present from the backend (defaults filled in). */
  qrStyle?: QrStyle
  /** The table asks guests for their name before an order. */
  requireGuestName?: boolean
  /** When guests pay: 'before' (prepaid in-app) or 'after' (dine-in default). Sprint 019 S1. */
  payTiming?: 'before' | 'after'
}

export type QrFrameOption = 'none' | 'card' | 'tent' | 'sticker'

/** How a table's QR is rendered — colour, centre logo, printed frame, label under the code and the
 * call-to-action above it. Mirrors backend `table.QRStyle`. */
export interface QrStyle {
  /** `#RRGGBB`. */
  colour: string
  logo: boolean
  frame: QrFrameOption
  /** Printed under the code; empty = the table's own name. */
  label: string
  cta: string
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
  /** The custom link code when the table has one; `url` then uses it instead of `token`. */
  slug?: string | null
  url: string
}

/** Answer of the live table-link availability check. */
export interface SlugCheck {
  slug: string
  available: boolean
  /** Why it can't be used: bad shape, a reserved word, or already taken. */
  reason?: 'invalid' | 'reserved' | 'taken'
}

export interface TableInput {
  branchId: string
  areaId: string | null
  label: string
  tag?: string | null
  note?: string | null
  seats: number
  /** note-2 #42 (all optional on create; on update `undefined` = unchanged, slug `''` = clear). */
  slug?: string | null
  qrStyle?: QrStyle
  requireGuestName?: boolean
  payTiming?: 'before' | 'after'
}

/** PATCH /owner/tables/:id body — the editable fields (the details modal autosaves these). */
export interface TableUpdate {
  label?: string
  seats?: number
  areaId?: string | null
  tag?: string | null
  note?: string | null
  slug?: string
  qrStyle?: QrStyle
  requireGuestName?: boolean
  payTiming?: 'before' | 'after'
}

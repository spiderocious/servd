/**
 * Mock fixtures for the owner **tables & QR** screen (list grid, new-table drawer, change-menu-
 * groups dialog, view-QR drawer) and the branch **areas** reads it depends on.
 *
 * Endpoints (relative to `/api/v1`, see `EP.*`):
 *   GET    /owner/tables                        (EP.OWNER_TABLES)             → OwnerTable[]
 *   GET    /owner/tables/:id                    (EP.OWNER_TABLE)              → OwnerTable (w/ menuGroupIds)
 *   POST   /owner/tables                        (EP.OWNER_TABLES)             → OwnerTable (created)
 *   PATCH  /owner/tables/:id                    (EP.OWNER_TABLE)              → OwnerTable (merged)
 *   DELETE /owner/tables/:id                    (EP.OWNER_TABLE)              → null
 *   POST   /owner/tables/:id/pause              (EP.OWNER_TABLE_PAUSE)        → OwnerTable (status paused)
 *   POST   /owner/tables/:id/resume             (EP.OWNER_TABLE_RESUME)       → OwnerTable (status active)
 *   PATCH  /owner/tables/:id/menu-groups        (EP.OWNER_TABLE_MENU_GROUPS)  → OwnerTable (menuGroupIds set)
 *   GET    /owner/tables/:id/qr                 (EP.OWNER_TABLE_QR)           → TableQrInfo
 *   GET    /owner/tables/:id/scans              (EP.OWNER_TABLE_SCANS)        → { count: number }
 *   GET    /owner/business/branches/:branchId/areas (EP.OWNER_BUSINESS_BRANCH_AREAS) → OwnerArea[]
 *   POST   /owner/business/areas                (EP.OWNER_BUSINESS_AREAS)     → OwnerArea (created)
 *
 * The screen calls `GET EP.OWNER_BUSINESS_BRANCH_AREAS(branchId)` for the area list and
 * `POST EP.OWNER_BUSINESS_AREAS` to add one (owner-tables-screen.tsx). The change-menu-groups
 * dialog + new-table drawer PATCH `EP.OWNER_TABLE_MENU_GROUPS` with body `{ menuGroupIds }`, NOT a
 * POST. `/scans` is typed `apiClient.get<{ count: number }>` in view-qr-drawer.tsx.
 *
 * Shape sources mirrored exactly (re-declared locally — these view types are NOT in `@servd/core`):
 *   - frontend/src/features/owner/types/tables.ts (OwnerTable, OwnerArea, TableQrInfo). `OwnerTable`
 *     `menuGroupIds` is omitted on the list to avoid an N+1 and only populated on the single-table GET.
 *
 * Data: 6 tables in the Main branch (`br_victoria_island_01`, matching the business/branch
 * fixture), 3 areas (Main hall / Terrace / Private room), QR tokens/URLs under the guest base, one
 * paused table, and per-table scan counts.
 */

import { mockError, registerMocks } from '../mock-registry'
import type { MockContext } from '../mock-registry'

// ── View types (mirror frontend/src/features/owner/types/tables.ts verbatim) ────────────────────

interface OwnerTable {
  id: string
  branchId: string
  areaId: string | null
  label: string
  tag?: string | null
  note?: string | null
  seats: number
  status: 'active' | 'paused'
  createdAt: string
  qrUrl?: string
  scansToday?: number
  menuGroupIds?: string[]
}

interface OwnerArea {
  id: string
  branchId: string
  name: string
  sortOrder: number
  tableCount?: number
}

interface TableQrInfo {
  tableId: string
  label: string
  token: string
  url: string
}

/** PATCH /owner/tables/:id/menu-groups body (change-menu-groups-dialog.tsx + new-table-drawer.tsx). */
interface TableMenuGroupsInput {
  menuGroupIds: string[]
}

/** POST /owner/tables body (new-table-drawer.tsx: branchId, areaId, label, seats, …). */
interface OwnerTableInput {
  branchId?: string
  areaId?: string | null
  label?: string
  tag?: string | null
  note?: string | null
  seats?: number
}

/** POST /owner/business/areas body (owner-tables-screen.tsx: { branchId, name }). */
interface OwnerAreaInput {
  branchId?: string
  name?: string
}

// ── Seed ids ──────────────────────────────────────────────────────────────────────────────────────

const BRANCH_ID = 'br_victoria_island_01'
const AREA_MAIN = 'area_main_floor_01'
const AREA_TERRACE = 'area_terrace_02'
const AREA_PRIVATE = 'area_private_room_03'
const GUEST_BASE = 'https://order.servd.app'

/** Guest QR deep-link for a table token (GUEST_BASE_URL/t/<token>). */
function qr(token: string): string {
  return `${GUEST_BASE}/t/${token}`
}

// ── Tables ────────────────────────────────────────────────────────────────────────────────────────

const TABLES: OwnerTable[] = [
  {
    id: 'tbl_01',
    branchId: BRANCH_ID,
    areaId: AREA_MAIN,
    label: 'Table 1',
    tag: 'T1',
    note: 'Window seat',
    seats: 4,
    status: 'active',
    createdAt: '2026-10-03T09:00:00.000Z',
    qrUrl: qr('q7Kp2mX9'),
    scansToday: 12,
  },
  {
    id: 'tbl_02',
    branchId: BRANCH_ID,
    areaId: AREA_MAIN,
    label: 'Table 2',
    tag: 'T2',
    note: null,
    seats: 2,
    status: 'active',
    createdAt: '2026-10-03T09:01:00.000Z',
    qrUrl: qr('b3Rn8vL4'),
    scansToday: 7,
  },
  {
    id: 'tbl_03',
    branchId: BRANCH_ID,
    areaId: AREA_MAIN,
    label: 'Table 3',
    tag: 'T3',
    note: 'Near the bar',
    seats: 6,
    status: 'active',
    createdAt: '2026-10-03T09:02:00.000Z',
    qrUrl: qr('f5Wz1cH6'),
    scansToday: 21,
  },
  {
    id: 'tbl_04',
    branchId: BRANCH_ID,
    areaId: AREA_TERRACE,
    label: 'Terrace 1',
    tag: 'TR1',
    note: 'Outdoor, shaded',
    seats: 4,
    status: 'active',
    createdAt: '2026-10-07T14:20:00.000Z',
    qrUrl: qr('m9Td6yP2'),
    scansToday: 5,
  },
  {
    id: 'tbl_05',
    branchId: BRANCH_ID,
    areaId: AREA_TERRACE,
    label: 'Terrace 2',
    tag: 'TR2',
    note: null,
    seats: 8,
    status: 'paused',
    createdAt: '2026-10-07T14:21:00.000Z',
    qrUrl: qr('k2Qb4jN8'),
    scansToday: 0,
  },
  {
    id: 'tbl_06',
    branchId: BRANCH_ID,
    areaId: null,
    label: 'Takeaway counter',
    tag: 'TA',
    note: 'Pickup only',
    seats: 1,
    status: 'active',
    createdAt: '2026-11-01T10:00:00.000Z',
    qrUrl: qr('x8Gs3dR5'),
    scansToday: 34,
  },
]

// ── Areas (sortOrder-ordered; tableCount derived from seeded tables) ─────────────────────────────

const AREAS_BASE: Array<Omit<OwnerArea, 'tableCount'>> = [
  { id: AREA_MAIN, branchId: BRANCH_ID, name: 'Main hall', sortOrder: 0 },
  { id: AREA_TERRACE, branchId: BRANCH_ID, name: 'Terrace', sortOrder: 1 },
  { id: AREA_PRIVATE, branchId: BRANCH_ID, name: 'Private room', sortOrder: 2 },
]

const AREAS: OwnerArea[] = AREAS_BASE.map((a) => ({
  ...a,
  tableCount: TABLES.filter((t) => t.areaId === a.id).length,
}))

// ── Lookup + builders ────────────────────────────────────────────────────────────────────────────

/** Flat index of every seeded table id → the table, so the per-id handlers resolve. */
const TABLE_INDEX: Record<string, OwnerTable> = {}
for (const t of TABLES) TABLE_INDEX[t.id] = t

/** 404 when a table id isn't one we seeded (SV-TABLE-ERR-0001, table not found). */
function tableOr404(id: string): OwnerTable {
  const table = TABLE_INDEX[id]
  if (!table) {
    mockError({
      status: 404,
      code: 'SV-TABLE-ERR-0001',
      message: 'This table no longer exists.',
      severity: 'not-found',
    })
  }
  return table
}

/** The menu groups a seeded table is pinned to (only surfaced on the single-table GET). */
const MENU_GROUPS_BY_TABLE: Record<string, string[]> = {
  tbl_01: ['mg_lunch_0001', 'mg_dinner_0002'],
  tbl_02: ['mg_lunch_0001'],
  tbl_03: ['mg_lunch_0001', 'mg_dinner_0002'],
  tbl_04: ['mg_lunch_0001'],
  tbl_05: ['mg_dinner_0002'],
  tbl_06: ['mg_lunch_0001'],
}

// ── Handlers ─────────────────────────────────────────────────────────────────────────────────────

registerMocks([
  // GET the tables grid (list view omits menuGroupIds). Honors the optional ?status= and ?area=
  // backend filters (note-2 #30) so the owner's Filter-view popover is exercised in mock.
  {
    method: 'GET',
    pattern: '/owner/tables',
    handler: ({ path }: MockContext): OwnerTable[] => {
      const q = new URLSearchParams(path.split('?')[1] ?? '')
      const status = q.get('status')
      const area = q.get('area')
      return TABLES.filter(
        (t) => (!status || t.status === status) && (!area || t.areaId === area),
      )
    },
  },

  // GET one table — WITH menuGroupIds populated. Unknown id → 404 (SV-TABLE-ERR-0001).
  {
    method: 'GET',
    pattern: '/owner/tables/:id',
    handler: ({ params }: MockContext): OwnerTable => {
      const id = params.id ?? ''
      const table = tableOr404(id)
      return { ...table, menuGroupIds: MENU_GROUPS_BY_TABLE[id] ?? [] }
    },
  },

  // POST a new table — echo a created OwnerTable from the posted body with a fresh id.
  {
    method: 'POST',
    pattern: '/owner/tables',
    handler: ({ body }: MockContext): OwnerTable => {
      const input = (body ?? {}) as OwnerTableInput
      return {
        id: `tbl_new_${Math.random().toString(36).slice(2, 10)}`,
        branchId: input.branchId ?? BRANCH_ID,
        areaId: input.areaId ?? null,
        label: input.label ?? 'New table',
        tag: input.tag ?? null,
        note: input.note ?? null,
        seats: input.seats ?? 4,
        status: 'active',
        createdAt: new Date().toISOString(),
      }
    },
  },

  // PATCH a table — backend replaces the whole object; echo the merged table. Unknown id → 404.
  {
    method: 'PATCH',
    pattern: '/owner/tables/:id',
    handler: ({ params, body }: MockContext): OwnerTable => {
      const existing = tableOr404(params.id ?? '')
      const input = (body ?? {}) as OwnerTableInput
      return {
        ...existing,
        branchId: input.branchId ?? existing.branchId,
        areaId: input.areaId === undefined ? existing.areaId : input.areaId,
        label: input.label ?? existing.label,
        tag: input.tag === undefined ? existing.tag : input.tag,
        note: input.note === undefined ? existing.note : input.note,
        seats: input.seats ?? existing.seats,
      }
    },
  },

  // DELETE a table — no body on success.
  {
    method: 'DELETE',
    pattern: '/owner/tables/:id',
    handler: (): null => null,
  },

  // POST pause — echo the table with status 'paused'. Unknown id → 404.
  {
    method: 'POST',
    pattern: '/owner/tables/:id/pause',
    handler: ({ params }: MockContext): OwnerTable => ({
      ...tableOr404(params.id ?? ''),
      status: 'paused',
    }),
  },

  // POST resume — echo the table with status 'active'. Unknown id → 404.
  {
    method: 'POST',
    pattern: '/owner/tables/:id/resume',
    handler: ({ params }: MockContext): OwnerTable => ({
      ...tableOr404(params.id ?? ''),
      status: 'active',
    }),
  },

  // PATCH the table's pinned menu groups (body { menuGroupIds }) — echo the table with them set.
  // The real call is a PATCH (change-menu-groups-dialog.tsx / new-table-drawer.tsx), not a POST.
  {
    method: 'PATCH',
    pattern: '/owner/tables/:id/menu-groups',
    handler: ({ params, body }: MockContext): OwnerTable => {
      const table = tableOr404(params.id ?? '')
      const input = (body ?? {}) as TableMenuGroupsInput
      return { ...table, menuGroupIds: input.menuGroupIds ?? [] }
    },
  },

  // GET the table's QR info. Unknown id → 404.
  {
    method: 'GET',
    pattern: '/owner/tables/:id/qr',
    handler: ({ params }: MockContext): TableQrInfo => {
      const id = params.id ?? ''
      const table = tableOr404(id)
      const token = `tok_${id}`
      return {
        tableId: id,
        label: table.label,
        token,
        url: `https://guest.servd.app/t/${token}`,
      }
    },
  },

  // GET the table's scan count — typed `{ count: number }` in view-qr-drawer.tsx. Unknown id → 404.
  {
    method: 'GET',
    pattern: '/owner/tables/:id/scans',
    handler: ({ params }: MockContext): { count: number } => {
      const table = tableOr404(params.id ?? '')
      return { count: table.scansToday ?? 0 }
    },
  },

  // GET a branch's areas (the tables screen reads this one).
  {
    method: 'GET',
    pattern: '/owner/business/branches/:branchId/areas',
    handler: (): OwnerArea[] => AREAS,
  },

  // POST a new area (body { branchId, name }) — echo a created OwnerArea with a fresh id.
  {
    method: 'POST',
    pattern: '/owner/business/areas',
    handler: ({ body }: MockContext): OwnerArea => {
      const input = (body ?? {}) as OwnerAreaInput
      return {
        id: `area_new_${Math.random().toString(36).slice(2, 10)}`,
        branchId: input.branchId ?? BRANCH_ID,
        name: input.name ?? 'New area',
        sortOrder: AREAS.length,
        tableCount: 0,
      }
    },
  },
])

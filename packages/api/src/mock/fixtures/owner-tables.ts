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
 *   GET    /owner/table-slug-check              (EP.OWNER_TABLE_SLUG_CHECK)   → { slug, available, reason? }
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
  /** note-2 #42: the table's readable short-link code (null = only its random QR code). */
  slug: string | null
  qrStyle: QrStyle
  requireGuestName: boolean
}

/** How the table's QR is rendered (note-2 #42). */
interface QrStyle {
  colour: string
  logo: boolean
  frame: 'none' | 'card' | 'tent' | 'sticker'
  label: string
  cta: string
}

const DEFAULT_QR_STYLE: QrStyle = { colour: '#1E3A8A', logo: true, frame: 'card', label: '', cta: 'Scan to order & pay' }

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
  slug: string | null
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
  slug?: string | null
  qrStyle?: QrStyle
  requireGuestName?: boolean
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

/** Guest QR short-link for a table code (GUEST_BASE_URL/m/<code>, the landing redirect). */
function qr(token: string): string {
  return `${GUEST_BASE}/m/${token}`
}

// ── Tables ────────────────────────────────────────────────────────────────────────────────────────

type SeedTable = Omit<OwnerTable, 'slug' | 'qrStyle' | 'requireGuestName'>

const SEED_TABLES: SeedTable[] = [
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

// Pad the seed to 19 tables so paging ("Showing 1–10 of 19 tables") is exercised in mock mode.
for (let n = SEED_TABLES.length + 1; n <= 19; n++) {
  SEED_TABLES.push({
    id: `tbl_${String(n).padStart(2, '0')}`,
    branchId: BRANCH_ID,
    areaId: n % 3 === 0 ? AREA_PRIVATE : n % 2 === 0 ? AREA_TERRACE : AREA_MAIN,
    label: `Table ${n}`,
    tag: `T${n}`,
    note: null,
    seats: 2 + (n % 4),
    status: n % 7 === 0 ? 'paused' : 'active',
    createdAt: '2026-11-02T10:00:00.000Z',
    qrUrl: qr(`pad${n}Qr`),
    scansToday: n % 9,
  })
}

/** Seed rows get the #42 defaults; the list is MUTABLE so created/edited tables persist for the session. */
const TABLES: OwnerTable[] = SEED_TABLES.map((t) => ({
  ...t,
  slug: null,
  qrStyle: { ...DEFAULT_QR_STYLE },
  requireGuestName: false,
}))

/** The tables under the list query's filters (status / area / q over label or area name). */
function filterTables(q: URLSearchParams): OwnerTable[] {
  const status = q.get('status')
  const area = q.get('area')
  const search = (q.get('q') ?? '').trim().toLowerCase()
  return TABLES.filter((t) => {
    if (status && t.status !== status) return false
    if (area && t.areaId !== area) return false
    if (search) {
      const areaName = AREAS_BASE.find((a) => a.id === t.areaId)?.name.toLowerCase() ?? ''
      if (!t.label.toLowerCase().includes(search) && !areaName.includes(search)) return false
    }
    return true
  })
}

// A couple of tables have guests seated, so the list shows "Ordering" for them (Figma: Ordering · Free · Paused).
for (const id of ['tbl_01', 'tbl_03']) {
  const t = TABLES.find((x) => x.id === id)
  if (t) (t as OwnerTable & { occupancy?: unknown }).occupancy = { sessionId: `sess_${id}`, seatedCount: 2, openedAt: new Date().toISOString() }
}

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

/** 404 when a table id isn't known (SV-TABLE-ERR-0001, table not found). Looks at the LIVE list. */
function tableOr404(id: string): OwnerTable {
  const table = TABLES.find((t) => t.id === id)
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

// ── Table link (slug) rules — mirror backend table.slug.go ────────────────────────────────────

const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/
const RESERVED = new Set(['menu', 'm', 't', 'api', 'admin', 'owner', 'kitchen', 'waiter', 'login', 'signup', 'cart', 'checkout', 'order', 'orders', 'pay', 'scan', 'entry', 'servd', 'help', 'app'])

function slugReason(slug: string, excludeId: string | null): '' | 'invalid' | 'reserved' | 'taken' {
  if (!SLUG_RE.test(slug) || slug.includes('--')) return 'invalid'
  if (RESERVED.has(slug)) return 'reserved'
  if (TABLES.some((t) => t.id !== excludeId && t.slug?.toLowerCase() === slug)) return 'taken'
  return ''
}

/** Mirrors the backend: a bad/taken slug is a 422/409 with the matching code. */
function checkedSlug(raw: string, excludeId: string | null): string | null {
  const slug = raw.trim().toLowerCase()
  if (!slug) return null
  const reason = slugReason(slug, excludeId)
  if (reason === 'taken') {
    mockError({ status: 409, code: 'SV-TBL-ERR-0022', message: 'That table link is already taken. Try another.' })
  }
  if (reason) {
    mockError({ status: 422, code: 'SV-TBL-ERR-0001', message: 'Some fields need attention.' })
  }
  return slug
}

/** The printed link: the slug when set, else the random code. */
function linkFor(t: OwnerTable): string {
  return `${GUEST_BASE}/m/${t.slug ?? `tok_${t.id}`}`
}

// ── Handlers ─────────────────────────────────────────────────────────────────────────────────────

registerMocks([
  // GET live availability of a candidate table link (?slug=&exclude=<tableId>).
  {
    method: 'GET',
    pattern: '/owner/table-slug-check',
    handler: ({ path }: MockContext): { slug: string; available: boolean; reason?: string } => {
      const q = new URLSearchParams(path.split('?')[1] ?? '')
      const slug = (q.get('slug') ?? '').trim().toLowerCase()
      if (!slug) mockError({ status: 422, code: 'SV-TBL-ERR-0001', message: 'Some fields need attention.' })
      const reason = slugReason(slug, q.get('exclude'))
      return reason ? { slug, available: false, reason } : { slug, available: true }
    },
  },

  // GET the tables grid (list view omits menuGroupIds). Honors the optional ?status= and ?area=
  // backend filters (note-2 #30) so the owner's Filter-view popover is exercised in mock.
  {
    method: 'GET',
    pattern: '/owner/tables',
    handler: ({ path }: MockContext): OwnerTable[] | { tables: OwnerTable[]; total: number; page: number; pageSize: number } => {
      const q = new URLSearchParams(path.split('?')[1] ?? '')
      const rows = filterTables(q)
      const pg = q.get('page')
      if (!pg) return rows.map((t) => ({ ...t }))
      const size = [10, 25, 50].includes(Number(q.get('pageSize'))) ? Number(q.get('pageSize')) : 10
      const page = Math.max(1, Number(pg) || 1)
      const slice = rows.slice((page - 1) * size, page * size).map((t) => ({ ...t, menuGroupIds: MENU_GROUPS_BY_TABLE[t.id] ?? [] }))
      return { tables: slice, total: rows.length, page, pageSize: size }
    },
  },

  // C-02: one bulk action with per-table results (explicit ids, or all tables matching the filters).
  {
    method: 'POST',
    pattern: '/owner/table-bulk',
    handler: ({ body }: MockContext) => {
      const b = (body ?? {}) as {
        action?: string
        ids?: string[]
        all?: boolean
        filters?: { status?: string; area?: string; q?: string }
        payload?: { areaId?: string | null; menuGroupIds?: string[] }
      }
      if (!['pause', 'resume', 'delete', 'move-area', 'menu-groups'].includes(b.action ?? '')) {
        throw mockError({ status: 422, code: 'SV-TBL-ERR-0003', message: 'That bulk action is not supported.' })
      }
      const targets = b.all
        ? filterTables(new URLSearchParams({ ...(b.filters?.status ? { status: b.filters.status } : {}), ...(b.filters?.area ? { area: b.filters.area } : {}), ...(b.filters?.q ? { q: b.filters.q } : {}) })).map((t) => t.id)
        : (b.ids ?? [])
      if (targets.length === 0) throw mockError({ status: 422, code: 'SV-TBL-ERR-0004', message: 'No tables to update.' })
      const results = targets.map((id) => {
        const t = TABLES.find((x) => x.id === id)
        if (!t) return { tableId: id, ok: false, code: 'SV-TBL-ERR-0010', message: "We couldn't find that table." }
        if (b.action === 'pause') t.status = 'paused'
        if (b.action === 'resume') t.status = 'active'
        if (b.action === 'move-area') t.areaId = b.payload?.areaId || null
        if (b.action === 'menu-groups') MENU_GROUPS_BY_TABLE[id] = b.payload?.menuGroupIds ?? []
        if (b.action === 'delete') TABLES.splice(TABLES.indexOf(t), 1)
        return { tableId: id, ok: true }
      })
      const succeeded = results.filter((r) => r.ok).length
      return { action: b.action, total: results.length, succeeded, failed: results.length - succeeded, results }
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

  // POST a new table — stores it (so it shows in the list and can be opened/edited), with the #42 fields.
  {
    method: 'POST',
    pattern: '/owner/tables',
    handler: ({ body }: MockContext): OwnerTable => {
      const input = (body ?? {}) as OwnerTableInput
      const created: OwnerTable = {
        id: `tbl_new_${Math.random().toString(36).slice(2, 10)}`,
        branchId: input.branchId ?? BRANCH_ID,
        areaId: input.areaId ?? null,
        label: input.label ?? 'New table',
        tag: input.tag ?? null,
        note: input.note ?? null,
        seats: input.seats ?? 4,
        status: 'active',
        createdAt: new Date().toISOString(),
        slug: checkedSlug(input.slug ?? '', null),
        qrStyle: { ...DEFAULT_QR_STYLE, ...(input.qrStyle ?? {}) },
        requireGuestName: input.requireGuestName ?? false,
        scansToday: 0,
      }
      created.qrUrl = linkFor(created)
      TABLES.push(created)
      return { ...created }
    },
  },

  // PATCH a table — merges the body (nil/undefined = unchanged, slug "" = clear) and persists it.
  {
    method: 'PATCH',
    pattern: '/owner/tables/:id',
    handler: ({ params, body }: MockContext): OwnerTable => {
      const existing = tableOr404(params.id ?? '')
      const input = (body ?? {}) as OwnerTableInput
      existing.branchId = input.branchId ?? existing.branchId
      existing.areaId = input.areaId === undefined ? existing.areaId : input.areaId
      existing.label = input.label ?? existing.label
      existing.tag = input.tag === undefined ? existing.tag : input.tag
      existing.note = input.note === undefined ? existing.note : input.note
      existing.seats = input.seats ?? existing.seats
      if (input.slug !== undefined) existing.slug = checkedSlug(input.slug ?? '', existing.id)
      if (input.qrStyle) existing.qrStyle = { ...existing.qrStyle, ...input.qrStyle }
      if (input.requireGuestName !== undefined) existing.requireGuestName = input.requireGuestName
      existing.qrUrl = linkFor(existing)
      return { ...existing, menuGroupIds: MENU_GROUPS_BY_TABLE[existing.id] ?? [] }
    },
  },

  // DELETE a table — no body on success.
  {
    method: 'DELETE',
    pattern: '/owner/tables/:id',
    handler: ({ params }: MockContext): null => {
      const i = TABLES.findIndex((t) => t.id === params.id)
      if (i >= 0) TABLES.splice(i, 1)
      return null
    },
  },

  // POST pause — echo the table with status 'paused'. Unknown id → 404.
  {
    method: 'POST',
    pattern: '/owner/tables/:id/pause',
    handler: ({ params }: MockContext): OwnerTable => {
      const t = tableOr404(params.id ?? '')
      t.status = 'paused'
      return { ...t }
    },
  },

  // POST resume — echo the table with status 'active'. Unknown id → 404.
  {
    method: 'POST',
    pattern: '/owner/tables/:id/resume',
    handler: ({ params }: MockContext): OwnerTable => {
      const t = tableOr404(params.id ?? '')
      t.status = 'active'
      return { ...t }
    },
  },

  // PATCH the table's pinned menu groups (body { menuGroupIds }) — echo the table with them set.
  // The real call is a PATCH (change-menu-groups-dialog.tsx / new-table-drawer.tsx), not a POST.
  {
    method: 'PATCH',
    pattern: '/owner/tables/:id/menu-groups',
    handler: ({ params, body }: MockContext): OwnerTable => {
      const table = tableOr404(params.id ?? '')
      const input = (body ?? {}) as TableMenuGroupsInput
      MENU_GROUPS_BY_TABLE[table.id] = input.menuGroupIds ?? []
      return { ...table, menuGroupIds: MENU_GROUPS_BY_TABLE[table.id] ?? [] }
    },
  },

  // GET the table's QR info. Unknown id → 404.
  {
    method: 'GET',
    pattern: '/owner/tables/:id/qr',
    handler: ({ params }: MockContext): TableQrInfo => {
      const id = params.id ?? ''
      const table = tableOr404(id)
      return {
        tableId: id,
        label: table.label,
        token: `tok_${id}`,
        slug: table.slug,
        url: linkFor(table),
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

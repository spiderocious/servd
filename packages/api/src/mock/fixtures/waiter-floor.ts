/**
 * Mock fixtures for the WAITER app's own endpoints (the staff-orders fixture already answers
 * GET /staff/branches/:id/orders, POST /staff/orders/:id/serve, GET /staff/branches/:id/tables).
 * This module adds what the waiter screens additionally read/write:
 *
 *   GET  /staff/branches/:id/calls      → CallView[]     (Calls board)
 *   POST /staff/calls/:id/accept        → CallView       (waiting → accepted, by me)
 *   POST /staff/calls/:id/pass          → CallView       (accepted → waiting)
 *   POST /staff/calls/:id/done          → CallView       (→ done, records responseSeconds)
 *   GET  /staff/branches/:id/floor      → FloorTableRow[] (Tables floor)
 *   POST /staff/sessions/:id/seated     → { ok }          ({ seatedCount })
 *   POST /staff/sessions/:id/assign     → { ok }          ({ ownerUserId })
 *   POST /staff/sessions/:id/close      → { ok }          (clear table)
 *   GET  /staff/branches/:id/roster     → RosterEntryView[] (cover/hand-off pickers)
 *   GET  /staff/shift                   → { current, next } (Me screen)
 *   POST /staff/shift/start|break|resume|end → ShiftView   (shift lifecycle)
 *   POST /auth/pin/verify               → { ok }           (PIN lock; 4321 is correct)
 *
 * Table/session ids line up with the staff-orders seed (`tbl_01..05`, `sess_01..05`) so a call on
 * `tbl_03` and that table's open order join up on the Tables screen. The signed-in waiter is the
 * synthetic `usr_me` (mock mode has no token, so screens fall back to the default branch and treat
 * `ownerUserId === user?.id` as null-vs-set; `usr_me` lets "mine" states still render).
 */
import { registerMocks, mockError, type MockContext } from '../mock-registry'

const BRANCH_ID = 'br_victoria_island_01'
const ME = 'usr_me'

type CallStatus = 'waiting' | 'accepted' | 'done' | 'cancelled'

interface CallView {
  id: string
  branchId: string
  tableId: string | null
  areaId: string | null
  status: CallStatus
  reasonId: string | null
  reasonLabel: string | null
  note: string | null
  source: 'guest' | 'kitchen' | 'staff'
  estimateSeconds: number
  takingLonger: boolean
  acceptedBy: string | null
  linkedOrderId: string | null
  responseSeconds: number | null
  createdAt: string
  acceptedAt: string | null
  doneAt: string | null
  cancelledAt: string | null
}

type ShiftStatus = 'scheduled' | 'on' | 'break' | 'off'

interface ShiftView {
  id: string
  userId: string
  branchId: string
  state: ShiftStatus
  scheduledStart: string | null
  scheduledEnd: string | null
  areasPlanned: string[]
  areasTonight: string[]
  startedAt: string | null
  breakStartedAt: string | null
  breakMinutes: number | null
  coverUserId: string | null
  handoverUserId: string | null
  endsAt: string | null
}

interface FloorTableRow {
  tableId: string
  sessionId: string
  ownerUserId: string | null
  seatedCount: number | null
  openedAt: string
  openOrders: number
}

interface RosterEntryView {
  userId: string
  name: string
  state: 'on' | 'break'
  areasTonight: string[]
  startedAt: string | null
}

// ── Helpers ────────────────────────────────────────────────────────────────────────────────────
function secsAgo(n: number): string {
  return new Date(Date.now() - n * 1000).toISOString()
}
function minsAgo(n: number): string {
  return new Date(Date.now() - n * 60_000).toISOString()
}
function minsAhead(n: number): string {
  return new Date(Date.now() + n * 60_000).toISOString()
}

// ── Seed: calls ──────────────────────────────────────────────────────────────────────────────────
const CALLS: CallView[] = [
  {
    id: 'call_01', branchId: BRANCH_ID, tableId: 'tbl_03', areaId: 'area_main', status: 'waiting',
    reasonId: 'rsn_question', reasonLabel: 'Ask a question', note: 'Is the catfish peppersoup very spicy?',
    source: 'guest', estimateSeconds: 120, takingLonger: true, acceptedBy: null, linkedOrderId: 'ord_02',
    responseSeconds: null, createdAt: secsAgo(150), acceptedAt: null, doneAt: null, cancelledAt: null,
  },
  {
    id: 'call_02', branchId: BRANCH_ID, tableId: 'tbl_01', areaId: 'area_terrace', status: 'waiting',
    reasonId: 'rsn_order', reasonLabel: 'Order more', note: 'Two more Star Radler, please.',
    source: 'guest', estimateSeconds: 120, takingLonger: false, acceptedBy: null, linkedOrderId: 'ord_01',
    responseSeconds: null, createdAt: secsAgo(40), acceptedAt: null, doneAt: null, cancelledAt: null,
  },
  {
    id: 'call_03', branchId: BRANCH_ID, tableId: 'tbl_02', areaId: 'area_main', status: 'accepted',
    reasonId: 'rsn_bill', reasonLabel: 'Bring the bill', note: null,
    source: 'guest', estimateSeconds: 120, takingLonger: false, acceptedBy: ME, linkedOrderId: 'ord_03',
    responseSeconds: null, createdAt: secsAgo(95), acceptedAt: secsAgo(60), doneAt: null, cancelledAt: null,
  },
  {
    id: 'call_04', branchId: BRANCH_ID, tableId: 'tbl_05', areaId: 'area_main', status: 'done',
    reasonId: 'rsn_water', reasonLabel: 'More water', note: null,
    source: 'guest', estimateSeconds: 120, takingLonger: false, acceptedBy: ME, linkedOrderId: null,
    responseSeconds: 48, createdAt: minsAgo(22), acceptedAt: minsAgo(21), doneAt: minsAgo(20), cancelledAt: null,
  },
]

// ── Seed: floor (open sessions) ──────────────────────────────────────────────────────────────────
const FLOOR: FloorTableRow[] = [
  { tableId: 'tbl_01', sessionId: 'sess_01', ownerUserId: ME, seatedCount: 2, openedAt: minsAgo(35), openOrders: 1 },
  { tableId: 'tbl_02', sessionId: 'sess_03', ownerUserId: ME, seatedCount: 4, openedAt: minsAgo(48), openOrders: 1 },
  { tableId: 'tbl_03', sessionId: 'sess_02', ownerUserId: null, seatedCount: 3, openedAt: minsAgo(20), openOrders: 1 },
  { tableId: 'tbl_04', sessionId: 'sess_04', ownerUserId: 'usr_amaka', seatedCount: 2, openedAt: minsAgo(30), openOrders: 1 },
  { tableId: 'tbl_05', sessionId: 'sess_05', ownerUserId: ME, seatedCount: 5, openedAt: minsAgo(60), openOrders: 0 },
]

// ── Seed: roster ─────────────────────────────────────────────────────────────────────────────────
const ROSTER: RosterEntryView[] = [
  { userId: ME, name: 'You', state: 'on', areasTonight: ['Main hall', 'Terrace'], startedAt: minsAgo(140) },
  { userId: 'usr_amaka', name: 'Amaka O.', state: 'on', areasTonight: ['VIP lounge'], startedAt: minsAgo(120) },
  { userId: 'usr_tunde', name: 'Tunde B.', state: 'break', areasTonight: ['Garden'], startedAt: minsAgo(100) },
]

// ── Seed: the waiter's own shift ──────────────────────────────────────────────────────────────────
let SHIFT: ShiftView = {
  id: 'shift_01', userId: ME, branchId: BRANCH_ID, state: 'on',
  scheduledStart: minsAgo(150), scheduledEnd: minsAhead(180),
  areasPlanned: ['Main hall', 'Terrace'], areasTonight: ['Main hall', 'Terrace'],
  startedAt: minsAgo(140), breakStartedAt: null, breakMinutes: null,
  coverUserId: null, handoverUserId: null, endsAt: minsAhead(180),
}

// ── Mutators ──────────────────────────────────────────────────────────────────────────────────────
function callOr404(id: string): CallView {
  const c = CALLS.find((x) => x.id === id)
  if (!c) throw mockError({ status: 404, code: 'SV-CALL-404', message: 'Call not found.' })
  return c
}

// ── Handlers ───────────────────────────────────────────────────────────────────────────────────────
registerMocks([
  // Calls board
  {
    method: 'GET',
    pattern: '/staff/branches/:branchId/calls',
    handler: (): CallView[] => CALLS.map((c) => ({ ...c })),
  },
  {
    method: 'POST',
    pattern: '/staff/calls/:id/accept',
    handler: ({ params }: MockContext): CallView => {
      const c = callOr404(params.id ?? '')
      c.status = 'accepted'
      c.acceptedBy = ME
      c.acceptedAt = new Date().toISOString()
      c.takingLonger = false
      return { ...c }
    },
  },
  {
    method: 'POST',
    pattern: '/staff/branches/:branchId/calls/help',
    handler: (): CallView => {
      const now = new Date().toISOString()
      const c: CallView = {
        id: `call_help_${Date.now()}`, branchId: BRANCH_ID, tableId: null, areaId: null, status: 'waiting',
        reasonId: null, reasonLabel: 'Call for help', note: null,
        source: 'staff', estimateSeconds: 120, takingLonger: false, acceptedBy: null,
        linkedOrderId: null, responseSeconds: null, createdAt: now, acceptedAt: null, doneAt: null, cancelledAt: null,
      }
      CALLS.unshift(c)
      return { ...c }
    },
  },
  {
    method: 'POST',
    pattern: '/staff/calls/:id/pass',
    handler: ({ params }: MockContext): CallView => {
      const c = callOr404(params.id ?? '')
      c.status = 'waiting'
      c.acceptedBy = null
      c.acceptedAt = null
      return { ...c }
    },
  },
  {
    method: 'POST',
    pattern: '/staff/calls/:id/done',
    handler: ({ params }: MockContext): CallView => {
      const c = callOr404(params.id ?? '')
      c.status = 'done'
      c.doneAt = new Date().toISOString()
      if (c.responseSeconds === null && c.acceptedAt) {
        c.responseSeconds = Math.max(
          0,
          Math.floor((new Date(c.acceptedAt).getTime() - new Date(c.createdAt).getTime()) / 1000),
        )
      }
      return { ...c }
    },
  },

  // Floor + session actions
  {
    method: 'GET',
    pattern: '/staff/branches/:branchId/floor',
    handler: (): FloorTableRow[] => FLOOR.map((f) => ({ ...f })),
  },
  {
    method: 'POST',
    pattern: '/staff/sessions/:id/seated',
    handler: ({ params, body }: MockContext): { ok: true } => {
      const f = FLOOR.find((x) => x.sessionId === params.id)
      if (f) f.seatedCount = (body as { seatedCount?: number | null } | null)?.seatedCount ?? null
      return { ok: true }
    },
  },
  {
    method: 'POST',
    pattern: '/staff/sessions/:id/assign',
    handler: ({ params, body }: MockContext): { ok: true } => {
      const f = FLOOR.find((x) => x.sessionId === params.id)
      if (f) f.ownerUserId = (body as { ownerUserId?: string | null } | null)?.ownerUserId ?? null
      return { ok: true }
    },
  },
  {
    method: 'POST',
    pattern: '/staff/sessions/:id/close',
    handler: ({ params }: MockContext): { ok: true } => {
      const i = FLOOR.findIndex((x) => x.sessionId === params.id)
      if (i >= 0) FLOOR.splice(i, 1)
      return { ok: true }
    },
  },

  // Roster (cover / hand-off pickers + Tables colleague names)
  {
    method: 'GET',
    pattern: '/staff/branches/:branchId/roster',
    handler: (): RosterEntryView[] => ROSTER.map((r) => ({ ...r })),
  },

  // Shift lifecycle (Me screen)
  {
    method: 'GET',
    pattern: '/staff/shift',
    handler: (): { current: ShiftView | null; next: ShiftView | null } => ({
      current: SHIFT.state === 'off' ? null : { ...SHIFT },
      next: null,
    }),
  },
  {
    method: 'POST',
    pattern: '/staff/shift/start',
    handler: ({ body }: MockContext): ShiftView => {
      const areas = (body as { areasTonight?: string[] } | null)?.areasTonight
      SHIFT = {
        ...SHIFT, state: 'on', startedAt: new Date().toISOString(),
        breakStartedAt: null, breakMinutes: null, coverUserId: null,
        areasTonight: areas ?? SHIFT.areasPlanned,
      }
      return { ...SHIFT }
    },
  },
  {
    method: 'POST',
    pattern: '/staff/shift/break',
    handler: ({ body }: MockContext): ShiftView => {
      const input = (body ?? {}) as { coverUserId?: string | null; minutes?: number | null }
      SHIFT = {
        ...SHIFT, state: 'break', breakStartedAt: new Date().toISOString(),
        breakMinutes: input.minutes ?? null, coverUserId: input.coverUserId ?? null,
      }
      return { ...SHIFT }
    },
  },
  {
    method: 'POST',
    pattern: '/staff/shift/resume',
    handler: (): ShiftView => {
      SHIFT = { ...SHIFT, state: 'on', breakStartedAt: null, breakMinutes: null, coverUserId: null }
      return { ...SHIFT }
    },
  },
  {
    method: 'POST',
    pattern: '/staff/shift/end',
    handler: ({ body }: MockContext): ShiftView => {
      const handover = (body as { handoverUserId?: string | null } | null)?.handoverUserId ?? null
      SHIFT = { ...SHIFT, state: 'off', handoverUserId: handover, endsAt: new Date().toISOString() }
      return { ...SHIFT }
    },
  },

  // PIN lock — the mock accepts 4321, rejects everything else (SV-AUTH-ERR-0106 would lock a device).
  {
    method: 'POST',
    pattern: '/auth/pin/verify',
    handler: ({ body }: MockContext): { ok: true } => {
      const pin = (body as { pin?: string } | null)?.pin ?? ''
      if (pin !== '4321') {
        throw mockError({ status: 401, code: 'SV-AUTH-ERR-0105', message: 'Wrong PIN. Try again.', severity: 'auth' })
      }
      return { ok: true }
    },
  },
])

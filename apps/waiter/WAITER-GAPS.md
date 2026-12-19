# Waiter app — migration status & gaps

Ported end-to-end from `frontend/src/features/waiter/**` into `web/apps/waiter` (sprint 007 RFC #3),
2026-12-19. Zero-Tailwind screens, wired to the live staff endpoints (mock-backed in dev), Figma-checked
across desktop + mobile, full gate green.

## A. Migration status

| Screen | Route | Status | Notes |
| --- | --- | --- | --- |
| Calls | `/waiter/calls` | ✅ | Waiting/Mine/Done tabs; frozen `CallCard` (waiting) + app-local `MineCard` (accepted); accept/pass/done; SSE + 10s poll |
| Orders | `/waiter/orders` | ✅ | Ready/In-kitchen/Served tabs; frozen `OrderCard` for ready; serve action; shift summary |
| Tables | `/waiter/tables[/:tableId]` | ✅ | Floor grid; detail in `Drawer` (right on tablet+, bottom sheet on phone); seated stepper / reassign / clear; seat-walk-in `Modal` |
| Me | `/waiter/me` | ✅ | Profile + `SegmentedControl` status toggle; shift stats; areas; settings; break + end-shift `Modal`s; shift-ended + not-on-shift states |
| Login (PIN) | `/waiter/login` | ✅ | 4-digit PIN lock, renders OUTSIDE the shell; verifies `POST /auth/pin/verify` (mock PIN = 4321) |

**Shell**: `AppShell` (bottom-bar shape — owns the bottom-bar↔rail switch). Primary nav is an app-local
`WaiterNav` that renders the frozen `WaiterTabBar` on phone and a vertical rail on tablet+. Header carries
the avatar + name + shift-end line + shift pill (`Badge`).

**Data layer** (`src/data/`): react-query hooks over `@servd/api` EP, SSE live-sync, shift lifecycle.
Branch is resolved via `useBranchId` (prefers the signed-in staff member's `homeBranchId`, falls back to
the business default branch in mock mode — same pattern as kitchen/owner).

**Mock fixtures**: `packages/api/src/mock/fixtures/waiter-floor.ts` adds calls / floor / roster / shift /
sessions / pin, keyed to the same `tbl_0x`/`sess_0x`/`br_victoria_island_01` ids as the staff-orders seed
so calls and open orders join up on the Tables screen. Orders/serve/tables come from `staff-orders.ts`.

## B. Backend / data gaps (flag to the backend engineer)

These are places where the screen wants data the wire doesn't carry yet. All were carried over from the
old frontend's `flagged-kitchen.md` / `product-gap.md`; re-confirmed while wiring the port.

- **Table names & floor plan** — `CallView.tableId`/`areaId` and `FloorTableView` are bare ids; the real
  label needs `GET /staff/branches/:id/tables` (wired), but there is no **floor-plan geometry** (area,
  seat position) reachable to the waiter role. The old Calls detail showed an honest "floor plan isn't
  available to this role yet" note instead of a fabricated layout; this port drops that whole floor-plan
  panel rather than invent it. *(flagged-kitchen Gap 3/9)*
- **Call "area" grouping** — `FloorTableView` has no `areaId`, so Tables shows one "Open tables" list
  rather than per-area sections. Needs an area field on the floor view.
- **"Call for help" / "Add to order" from a call** — no dedicated backend action on a call; kept as a
  visible affordance with an honest "not available yet" toast (never-drop rule). *(product-gap #9)*
- **Seat a brand-new walk-in** — opening a fresh table session (`POST /staff/branches/:id/sessions`) is
  gated `manage-tables`, which the waiter seed doesn't have. The seat-walk-in sheet explains a manager
  must open the table, then the waiter can claim + seat it. Confirm this is the intended gating.
- **Multi-branch switch (Me → Branch)** — `homeBranchId` is fixed per staff account server-side; the row
  stays but is worded honestly ("set by your manager") rather than switching branches.
- **Calls/response analytics scoping** — the "avg response" and "answered today" figures are computed
  client-side from the loaded `CallView[]` (same as the old frontend). A server-side daily rollup would be
  more accurate across pagination, but the per-waiter board is small so the client sum is fine for now.

## C. Intentional divergences from the old frontend / Figma (by design, not gaps)

- **Shift pill** — rendered as a token `Badge` (positive/warning/default) rather than the old custom
  dot+label pill. Reads the same; no status dot.
- **Accepted-call card** — the frozen `CallCard` is the *waiting-state* accept/pass card; the accepted
  ("You're on it") card is a separate app-local `MineCard` (brand border + on-it timer + mark-done), per
  the shared-vs-separate rule. The old single component carried both states.
- **Call detail panel** — the old desktop had a dedicated accepted-call detail panel (timer card, where
  card, request card). This port folds the essential actions (mark-done, call-for-help) into the inline
  `MineCard` and drops the separate detail panel, because its richest content (floor plan, linked-order
  deep-link) is gap-blocked anyway (see B).
- **Table detail** — opens in the frozen `Drawer` (right on tablet+, bottom sheet on phone) rather than
  the old bespoke side-panel/full-page split. Same fields and actions.
- **Status / break timers** — kept exact (live 1s tick for call + break timers).

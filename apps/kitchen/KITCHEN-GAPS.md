# 🍳 Kitchen app — migration + backend/design gaps

> **Audience: Feranmi + the backend engineer.** This tracks the `apps/kitchen` migration from the old
> `frontend/src/features/kitchen` SPA into the `web/` monorepo, and every place the kitchen UI deviates
> from Figma because an endpoint, field, or state isn't backed. Companion to the owner app's
> `apps/owner/FIGMA-PASS-2.md`.
>
> Figma file `dsroCp3uKgv0ksHAbiB2en`, page **"Waiter & Kitchen" → "Kitchen app · All flows"**
> (2256:1942). Node URL form: `…/Servd?node-id=<node>` (`:` → `-`).
>
> **Money is minor units (kobo)** with `{amount,currency,currencyCode}` (per the owner app's model).

## Status legend
`[ENDPOINT]` whole route missing · `[FIELD]` route exists, add field(s) · `[DATA]` endpoint exists,
mock/seed just needs realism · `[FE-ONLY]` backed already, UI just needs wiring · `[DESIGN]` a Figma vs
code divergence to resolve.

---

## A. Migration scope & status

| # | Screen | Route | Figma (desktop / mobile) | Status |
|---|--------|-------|--------------------------|--------|
| 1 | Orders board (Kanban) | `/kitchen/display` | 2107:394 / 2115:683 | ✅ done · Figma-checked · browser-verified |
| 2 | Dashboard ("Today in the kitchen") | `/kitchen/dashboard` | 2108:428 / 2115:911 | ✅ done · Figma-checked · browser-verified |
| 3 | Menu (availability) | `/kitchen/menu` | 2231:1043 / 2233:1726 | ✅ done · Figma-checked · browser-verified |
| 4 | Orders (tabbed list variant) | `/kitchen/orders` | 2115:683 (mobile orders) | ✅ done · browser-verified |

**Migration complete (2026-12-19).** Shell: tabbed top bar (Orders / Menu / Dashboard) on `@servd/ui`
`AppShell` (`nav: tabs`). Data layer: `src/data/` (react-query hooks + SSE live-sync + 10s poll,
shared ticket-view helpers). Zero Tailwind in screens — lint path flipped to **error** in
`eslint.config.mjs`. Mock fixtures added (`kitchen-menu.ts` + kitchen handlers in `staff-orders.ts`:
stations CRUD, ticket line-done, station routing, staff tables). Full gate (typecheck/lint/build)
green across core/api/ui/kitchen/owner.

UI components consumed from `@servd/ui` (all pre-built & frozen): `KitchenTicket`, `Board`/`BoardColumn`,
`StatCard`, `Chart`, `Drawer`, `Modal`, `Radio`/`RadioGroup`, `Switch`, `Input`, `Tabs`, `CategoryPill`,
`ListRow`, `Select`, `Badge`, `Divider`, layout primitives. App-local widgets (zero Tailwind):
`TakeoffModal`, `SizeToggleDrawer`.

### Data layer (endpoints — all exist in `@servd/api` EP registry)
- `GET /staff/branches/:id/orders` · `GET …/tickets?status=all`
- `POST /staff/tickets/:id/(start|ready)` · `POST /staff/tickets/:id/lines/:lineId/done` ·
  `POST /staff/tickets/:id/station`
- `GET/POST /staff/branches/:id/stations` · `PATCH/DELETE /staff/stations/:id`
- `GET /staff/branches/:id/tables`
- `GET /kitchen/items` · `POST /kitchen/availability`
- `GET /owner/business/profile` · `/owner/business/branches` (header name)
- SSE: `order.order.created` / `order.order.status_changed` / `order.ticket.updated` (+ 10s poll fallback)

---

## B. Backend / data gaps (found wiring kitchen; to hand to the backend engineer)

> Confirmed screen-by-screen during this migration against the live `@servd/api` surfaces. Hand to the
> backend alongside the owner gaps (`apps/owner/FIGMA-PASS-2.md`).

**Dashboard (2108:428) — the KPI set & slowest-dishes can't be fully backed:**
- **[FIELD] Per-dish average prep time** ⚠️ — Figma's "Slowest dishes" shows **prep minutes per dish**
  (e.g. "26 min", with a "target 20 min" bar). `OrderLineView` carries **no timing**, and the ticket's
  `TicketLineView.doneAt` is per-line, not a per-dish aggregate. **Built it count-only** ("3×") with an
  on-screen note. Needs a per-dish prep-time rollup. *(Same root as owner gap #16.)*
- **[FIELD] KPI delta/context sublabels** — Figma tiles carry context: *Avg prep* "2 min faster than
  last Saturday", *Orders served* "₦1,284,500 in sales", *In the queue* "2 new · 4 cooking", *On time*
  "96% · 5 of 142 went past 25 min". None of these (period-over-period delta, sales total on this view,
  on-time %) are in any kitchen endpoint. **Built a plain KPI set** (Orders today / Avg prep / Late now /
  Cancelled) — all derivable from the orders feed. Needs: an on-time % (needs a per-order target+actual),
  a sales total on the kitchen summary, and previous-period deltas.
- **[FIELD] "On time %" / target-vs-actual** — no per-order `prepTarget` vs `actualPrep` comparison is
  exposed for a rollup; `prepTargetMinutes` exists per order but there's no served-within-target count.
- **[DATA] "Orders by hour"** — fully real (every order's `placedAt`). **No gap.**
- **[FIELD] Station live load** — Figma's "Stations right now" shows **ticket count + "1 late" + Clear**
  per station. We have `ticket.stationId` so active-count is derivable, but **"late per station"** needs
  the ticket late flag joined per station, and **"Clear"** (bulk-advance a station's tickets) has no
  endpoint. Built the **station-management** view (rename/remove/add) instead, which the old frontend
  chose as the real capability.

**Board (2107:394):**
- **[FIELD] Ticket area + server name** — Figma ticket subtitle is `ORD-2052 · Main hall · Amaka`
  (ref · **area/zone · server**). `OrderView`/`TicketView` expose neither an area/zone nor a server name.
  Built subtitle = order ref only (+ "Counter" fallback for no table). Needs `areaName` + `serverName`
  (or a join) on the staff order/ticket view.
- **[DATA] Variation/side sub-lines** — **resolved**: `TicketLineView.variationLabel`/`sideLabels` exist;
  composed into the ticket item sub-line ("Large · extra yaji"). ✅

**Menu (2231:1043):**
- **[FIELD] Dish photo** — Figma shows a thumbnail per dish. `KitchenItemView` has **no `photoUrl`**.
  Omitted (no placeholder, to avoid a dead grey square). Needs `photoUrl` on `KitchenItemView` (the
  owner item DTO already has `PhotoURL` per the owner gaps — surface it on the kitchen view too).
- **[FIELD] Dish "which menus" line** — Figma meta reads "Lunch · Dinner · 3 sizes · 2 add-ons". We have
  the **option counts** (built: "N sizes · M add-ons") but **not which menu groups (Lunch/Dinner)** a
  dish belongs to — `KitchenItemView` carries one `groupName`, not the menu-schedule membership.
- **[DATA] Option counts** — **resolved**: `variations`/`sides` lengths rendered. ✅

**Tickets / allergy:**
- **[?] Allergy notes** — `KitchenTicket` supports a dedicated `allergyNote` (amber callout in Figma —
  e.g. "Nut allergy. Keep the yaji on the side"). `TicketView`/`OrderView` expose only a free-text
  `note`, with no structured allergy flag. Surfacing the order/line `note` as the item sub-line today;
  **not** promoting it to the dedicated allergy callout (can't tell an allergy note from any other note).
  Confirm whether allergy should be a structured field.

---

## C. Figma vs code divergences (intentional, documented)

- **Dashboard KPI tiles & slowest-dishes** — diverge from Figma because the richer figures aren't backed
  (see §B). The old frontend made the same call; kept honest/derivable metrics + an on-screen note rather
  than inventing data.
- **Stations panel** — Figma shows live load (counts/late/Clear); built as a management panel
  (add/rename/remove) — the real capability the station endpoints support.
- **Switch accent** — Figma's availability toggles read green-when-on; the DS `Switch` is brand-blue.
  Left as the DS component (consistent across apps); not an app-level override.
- **Category panels** — Figma wraps each category in a bordered card; built as flat rows + dividers +
  a left category rail. Same information; lighter chrome. Low priority.
- **Clock pill** — Figma's header clock is a dark pill; built as plain muted text in the shell
  `headerExtra`. Cosmetic.
- **Mobile header** — `AppShell`'s frozen `tabs` shell lays brand + tabs + extras in one non-wrapping
  row. On a phone that overflowed, so the shell drops the brand subtitle + header stats + clock on
  mobile (via `Responsive`), leaving the three tabs. The old frontend used a stacked second row; the
  single-row + priority-drop reads cleanly and needs no `AppShell` change.

---

_Last updated: 2026-12-19 — migration complete, Figma pass done, gate green._

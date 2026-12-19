# Guest app — migration status & gaps

Ported end-to-end from `frontend/src/features/customer/**` into `web/apps/guest` (sprint 007 RFC #3),
2026-12-19. Zero-Tailwind screens, wired to the live guest endpoints (mock-backed in dev), Figma-checked
across desktop + mobile, full gate green. The guest is **unauthenticated** — the table token in the URL
is the only credential (every request is `skipAuth`).

## A. Migration status

| Screen | Route | Status | Notes |
| --- | --- | --- | --- |
| Menu / Browse | `/customer/menu/:tableToken` | ✅ | Storefront: popular + category sections (`ItemCardPopular`/`ItemCardGrid`), item detail, cart, call-waiter, appearance; mobile-first |
| QR landing | `/t/:token` | ✅ | Resolves the QR link → menu route, fires the scan beacon (best-effort). Renders no UI |
| Mock checkout | `/mock-checkout` | ✅ | Dev-only hosted-checkout stand-in; posts the mock provider webhook |

**Overlays (within Menu)**: item detail (`MealView` — variation/side pickers + qty + add), basket
(`CartPanel` — lines + note + send order → order-placed tracker + pay), call-a-waiter (`CallForm` →
`WaiterCallModal` status), appearance (`Modal`). The item-detail, cart and call-form are app-local
widgets (richer than the frozen `ItemDetailSheet`/`CartBar`, which are used where they fit).

**Frozen `@servd/ui` components reused directly**: `ItemCardPopular`, `ItemCardGrid`, `CartBar`,
`CallWaiterButton`, `WaiterCallModal`, `CategoryPill`, `Thumbnail`, `Modal`, `Drawer`.

**Data layer** (`src/data/`): `useMenu` (GET menu), `useCart` (localStorage per table token, with the
exact variation/side pricing from the old frontend), `useWaiterCall` (POST call → poll track), and
`useOrderTrack` (poll order track). No SSE — guests have no staff token, so everything polls, same as
the old frontend.

**Mock fixtures**: `packages/api/src/mock/fixtures/guest-menu.ts` — a full menu (4 categories, items
with variations/sides/sold-out), place-order (freezes totals + ref), order-track (auto-advances
incoming→preparing→ready by age), pay (pending charge → `mock.pay` hostedUrl), call (auto-advances
open→accepted→done), call-reasons, QR scan beacon, and the mock webhook.

## B. Backend / data gaps (flag to the backend engineer)

Carried over from the old frontend's `flagged.md` / `product-gap.md`; re-confirmed while wiring the port.

- **No guest SSE** — `GET /stream` requires a staff token the guest never has, so order + call status are
  **polled** (4–5s). A guest-safe realtime channel (token-scoped to the table token) would remove the
  poll latency; not blocking. *(use-waiter-call / use-order-track)*
- **Call status has no "arrived" signal** — `CallGuestView` only reports open/accepted/done + takingLonger;
  there's no distinct "waiter physically arrived" status, so `done` is treated as arrived. A real arrival
  event would make the "At your table" step truthful. *(product-gap, use-waiter-call)*
- **Item photos** — `GuestItem.photoUrl` is on the wire but every seed item is null, so cards + the detail
  sheet show the plate placeholder. Real photos need owner uploads reaching the guest menu view.
- **Variation/side `[]` vs `null`** — the Go backend marshals `null` (not `[]`) when an item has none;
  the data layer always goes through `variationsFor()`/`sidesFor()` which coalesce, so this is handled —
  flagging only so it isn't "fixed" into a crash by assuming arrays.
- **Hotel "Room service" variant** — a whole room-service storefront variant is designed in Figma
  (2320:674 / web 2330:740) but was never built in the old frontend and is out of scope for this port.

## C. Intentional divergences from the old frontend / Figma (by design, not gaps)

- **Item detail / cart as `Drawer`** — the old frontend hand-rolled a blurred-scrim overlay (centred on
  desktop, bottom sheet on mobile) with bespoke hexes. This port uses the frozen `Drawer` (right on
  desktop, bottom on mobile) for the same behaviour, token-themed. Same fields + flow.
- **Appearance** — the old `system/light/dark` three-way popover is simplified to the app's light/dark
  `ThemeProvider` toggle in a `Modal` (the monorepo theme provider has no `system` mode; global pref is
  light-first). Could add `system` later if the design still wants it.
- **Menu cards** — use the frozen `ItemCardPopular`/`ItemCardGrid` rather than the old bespoke
  desktop/mobile card pairs. The `variationCount` "N variations" badge is preserved.
- **Category scroll-spy** — the old frontend tracked the active chip via scroll position per breakpoint;
  this port keeps click-to-scroll + sets the active chip on click (no scroll-spy observer). Cosmetic.
- **Cart totals** — computed client-side for display only; the server recomputes + freezes real totals on
  place-order (unchanged behaviour, same as the old frontend).

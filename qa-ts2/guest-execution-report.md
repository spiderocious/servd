# QA Execution Report — Guest app (`apps/guest`)

**Date:** 2026-12-20
**Pass:** QA ts2 (`tech support 2 [739fa2]`) — the **empty-DB / from-zero** pass
**Build:** `web/` monorepo, guest app on Vite 8, served `VITE_USE_MOCK=false VITE_API_BASE_URL=http://localhost:8091`
**App:** http://localhost:5273 · **API:** http://localhost:8091 (real Go backend, DB `servd_qa2`, **0 businesses**)
**Auth:** n/a — guest is unauthenticated (table token in URL is the only credential)
**Screenshots:** `web/qa-ts2/screenshots/guest/`
**Method:** persona-MAX — Mode 1 (agent-browser, real browser) + Mode 2 (source audit). Wiring verified in HAR (all API calls hit `localhost:8091`).

---

## Summary

| Phase | Pass | Fail | Skip | Blocked |
|-------|------|------|------|---------|
| Entry screen (E) | 8 | 0 | 0 | 0 |
| QR scanner (E-S) | 3 | 0 | 0 | 0 |
| Menu error surface (M) | 5 | **1** | 0 | 0 |
| Demo storefront (MD) | 10 | 0 | 1 | 0 |
| Cross-cutting (CC) | — | — | — | — |

**Total: 26 PASS / 1 FAIL / 1 SKIP.** Findings: **1×P2** (G01, the headline), **react-query rule deviation (P2/debt)**, **4×P3** nits. No P0/P1. No crashes, no blank screens, no unhandled JS exceptions anywhere in the guest app.

**Headline:** the guest storefront is solid and defensive (graceful camera-denial, correct money math, clean break-it handling). The one real bug is a **frontend↔backend contract mismatch** (G01): every invalid/expired/paused table code is mislabeled as a *connection* problem and offers a dead-end "Try again," because the FE only treats HTTP 404 as not-found while the backend deliberately returns **403 `SV-MENU-ERR-0005`** for all bad guest tokens. This directly hits the from-zero journey — on this empty DB, **no** code is valid, so every real-looking code lands on the wrong error.

---

## Pre-flight notes
- `GET /healthz` → `{postgres:ok,mongo:ok,redis:ok,status:ok}`.
- `GET /api/v1/menu/<anycode>` → **403 `SV-MENU-ERR-0005`** "This table's menu link isn't active." (empty DB; also confirmed for `x`, `A`, `999999999999`). Only a path-traversal (`../etc`) yields 404 `SV-REQ-ERR-0404`.
- `GET /api/v1/ref/call-reasons` → **200 `SV-CFG-OK-0003`**, 4 system defaults — public reference data works on an empty DB.
- HAR confirms the app calls `http://localhost:8091/...` (not mocks). `VITE_USE_MOCK=false` honored.

---

## E — Entry screen (`/`)

| ID | Result | Notes |
|----|--------|-------|
| E-01 | **PASS** | ServdMark + "Welcome" + scan button + code input + "Go to menu". Tab title "Servd — Order". `E-01-entry.png` |
| E-02 | **PASS** | "Go to menu" disabled when input empty/whitespace |
| E-03 | **PASS** | Valid-looking code → navigates to `/<code>` |
| E-04 | **PASS** | `  /A12  ` trimmed + leading slashes stripped → `/A12` |
| E-05 | **PASS** | Enter key submits (enterKeyHint=go) |
| E-06 | **PASS** | 500-char code → no crash, navigates (long URL), error renders, no JS errors |
| E-07 | **PASS** | Emoji/non-Latin `🍔表A12` → `encodeURIComponent` → valid URL (`%F0%9F%8D%94%E8%A1%A8A12`), no crash |
| E-08 | **PASS** | `../../etc/passwd` → encoded (no route escape); `ABC?x=1#y` → encoded, no crash; `%00` handled. No unescaped nav, no crash. |
| E-09 | **PASS** | Whitespace-only → button stays disabled, no navigation (stays `/`) |

## E-S — QR scanner (`qr-scanner.tsx`)

| ID | Result | Notes |
|----|--------|-------|
| E-S1 | **PASS** | "Scan QR code" opens scanner ("Scan table QR") |
| E-S2 | **PASS** | Camera denied (headless, no cam) → graceful: "Camera access blocked / Allow camera access… or enter the table code by hand." + "Enter code instead". No crash, no JS errors. `E-S2-scanner-nocam.png` |
| E-S3 | **PASS** | "Enter code instead" returns to entry ("Welcome") |

## M — Menu error surface (`/:code`) — primary spine

| ID | Result | Notes |
|----|--------|-------|
| M-01 | **PASS** | Loading → `<MenuSkeleton>` before response |
| M-02 | **FAIL** | **BUG-NEW-G01 (P2):** invalid code `A12B34` (403 `SV-MENU-ERR-0005`) shows generic **"Couldn't load the menu / Check your connection and try again"** instead of **"Table not found"**. `M-02-BUG-generic-error-for-invalid-code.png` |
| M-02b | **PASS (contrast)** | The real **"Table not found"** UI DOES render — but only via a 404 path (`/..%2F..%2Fetc` → `SV-REQ-ERR-0404`). Proves the branch works; it's keyed on the wrong status. `M-02b-notfound-ui-only-via-404.png` |
| M-03 | **PASS** | (on the 404 path) "Enter a different code" → `/` |
| M-06 | **FAIL→confirms G01** | "Try again" on an invalid code re-fires GET → 403 again → stuck in a loop (recovery can never succeed). HAR confirmed. |
| M-08 | **PASS** | Error copy shown is human-readable, never raw JSON/trace |

> M-05/M-07 (true server-500 / offline distinct from invalid-code) folded into G01 — the FE's only non-404 error branch is the "network" one, so a genuine 500 and an invalid code render identically. The copy ("check your connection") is correct ONLY for the true-network case.

## MD — Demo storefront (`/demo`, fixture data)

| ID | Result | Notes |
|----|--------|-------|
| MD-01 | **PASS** | Full storefront: "The Peppersoup Villa" + 5 categories + item cards. Money as **₦6,500.00** (comma-grouped, 2dp). `MD-01-demo-menu.png` |
| MD-02 | **PASS** | Category pills scroll to section (via `getElementById` — see CC-04) |
| MD-03 | **PASS** | Item card → MealView sheet (variations/description/qty/Add). `MD-03-meal-view.png` |
| MD-06a | **PASS** | No variation pre-selected → header ₦0.00 + "Add to cart" **disabled** until a variation is picked (correct — required choice). Selecting "Extra hot" enables Add. |
| MD-06b | **PASS** | Qty stepper: decrease disabled at 1; increase works to 4; no NaN. `MD-06-meal-qty.png` |
| MD-04 | **PASS** | Add (qty 4) → CartBar "4 orders / Checkout". `MD-04-cart-bar.png` |
| MD-05 | **PASS** | Cart: "Catfish peppersoup / Extra hot / **₦28,000.00**" (= 4×₦7,000 ✓), Subtotal ₦28,000.00, "Taxes…after you send", "Send order". **Money math exact, no float drift.** `MD-05-cart-panel.png` |
| MD-07 | **PASS** | Call-waiter form loads the 4 live reasons from `/ref/call-reasons`. `MD-07-call-form.png` |
| MD-08 | **PASS** | Submit call on `/demo` (undefined token) → no POST (correct), no crash. |
| MD-09 | **PASS** | Theme toggle flips `data-theme` dark⇄light (body bg `rgb(17,17,16)`⇄`rgb(245,245,244)`); persists on reload. `MD-09-theme-toggled.png` |
| MD-10 | **PASS (+2 P3 nits)** | "Appearance" modal (Light/Dark) works but is redundant with the header toggle (CC-06); its trigger always renders a `<Sun>` icon regardless of theme (CC-05). `MD-10-appearance-modal.png` |
| MD(real call/order/pay) | **SKIP** | The real waiter-call + order-send + payment flows need a live table token; an empty DB has none. Belongs to the seeded pass (ts1). Guest payment launcher → mock-checkout tested at surface only. |

---

## Cross-cutting audit (Mode 2 — source)

Conventions from `web/rules.md`: zero Tailwind in `features/**`; `@icons` only; react-query only; `ROUTES`/`EP` constants; no cross-app imports; no raw hex.

| ID | File | Finding | Severity |
|----|------|---------|----------|
| CC-01 | — | Tailwind utilities in screens: **none** ✓ | — |
| CC-02 | — | Direct `lucide-react`/`@remixicon/react` imports: **none** (all via `@icons`) ✓ | — |
| CC-03 | — | Inline `/api` paths / `fetch` in features: **none** (all via `apiClient`+`EP`) ✓ · `any`/`console.log`/non-null-assert/cross-app-import: **none** ✓ | — |
| CC-04 | `features/menu/menu-screen.tsx:112` | `document.getElementById(...).scrollIntoView` — direct DOM query in a React component (benign scroll, but the rule frowns on it) | P3 |
| CC-05 | `features/menu/menu-screen.tsx:205` | Appearance trigger hardcodes `<Sun>` regardless of theme (line 203's real toggle correctly conditionals Sun/Moon) — minor visual inconsistency | P3 |
| CC-06 | `features/menu/menu-screen.tsx:205,335` | Two theme controls (header toggle + "Appearance" modal) do the same thing — redundant UX | P3 |
| CC-07 | `features/mock-checkout/mock-checkout-screen.tsx:48,57` | Hardcoded `background: '#0b0b0b'` (raw hex, inline style) instead of a token — dev-only surface | P3 |
| CC-08 | `data/use-cart.ts` (useMenu), `data/use-order-track.ts`, `data/use-waiter-call.ts` | **Rule §7 deviation:** all three guest data hooks use raw `useEffect` + `apiClient` + `useState` polling, **not react-query** ("data fetching is react-query only"). Likely a faithful port of the old poll-based guest (no guest SSE), but it deviates from the stated rule and is the mechanism behind G01 (manual error mapping) and OBS-G02 (StrictMode double-fetch). | P2 (debt) |

---

## New Bugs Found

### BUG-NEW-G01 — Invalid/expired/paused table code shows a "connection" error, not "Table not found" (P2)

**File:** `apps/guest/src/data/use-cart.ts:102` (`useMenu` catch block)
**API:** `GET /api/v1/menu/:code` → **HTTP 403 · `SV-MENU-ERR-0005` · severity `forbidden`** ("This table's menu link isn't active.")

The error-kind mapping is:
```ts
const notFound = err instanceof ApiError && (err.isNotFound() || err.status === 404)
```
`ApiError.isNotFound()` is `severity === 'not-found'` only. The backend **deliberately** returns `403 / severity:forbidden` (code `SV-MENU-ERR-0005`) for *every* invalid/inactive/expired guest table token — this is an intentional, documented anti-enumeration decision (backend QA handoff §6: "guest bad-tokens never 404, always 403"). So `isNotFound()` is false and `status===404` is false → the code falls through to the generic `network` branch and the guest sees **"Couldn't load the menu / We couldn't load the menu. Check your connection and try again."** with **[Try again] [Scan or enter a code]**. "Try again" re-fires the same GET → 403 again → endless loop (verified live via HAR). The correct not-found UI ("Table not found / That table code isn't valid… scan again or re-enter" + [Scan QR code again] [Enter a different code]) exists and renders — but only for a true 404, which a normal bad code never produces.

**Impact:** on an empty/new tenant (and for any real mistyped/expired/paused code), the single most common guest error is mislabeled as the guest's own internet problem, and the offered recovery can never succeed. This breaks the first step of the from-zero guest journey.

**Fix:** map the backend's inactive-link code to the not-found experience. In `use-cart.ts:102`:
```ts
const notFound =
  err instanceof ApiError &&
  (err.isNotFound() || err.status === 404 || err.code === 'SV-MENU-ERR-0005' || err.isForbidden())
```
`ApiError` already exposes `.code` and `.isForbidden()`. The backend's 403-not-404 is intentional and must not change, so the FE owns this mapping. (Consider: any `severity:forbidden` on the public menu endpoint is a bad-link, so `|| err.isForbidden()` alone covers it cleanly.)

**Evidence:** `screenshots/guest/M-02-BUG-generic-error-for-invalid-code.png` (the bug) vs `M-02b-notfound-ui-only-via-404.png` (the correct UI, reachable only via 404).

### OBS-G02 — Menu GET fires 2–3× per load — **CONFIRMED DEV-ONLY, CLOSED (prod-build verified 2026-12-20)**

`GET /api/v1/menu/:code` fired 2–3 times per load in **dev** (two OPTIONS + multiple GETs, HAR-confirmed) — React 18 StrictMode double-invoking the `useMenu` `useEffect`.
**Prod-build check:** built guest for production (`nx build guest`, `VITE_USE_MOCK=false` → :8091) and served it via `vite preview` on :5373 (bundled `assets/*.js`, not Vite source). Clean measurement, fresh browser profile: **exactly 1 `GET /api/v1/menu/:code` per load** (1 OPTIONS preflight + 1 GET). The StrictMode double-invoke is gone in production — **OBS-G02 does not affect prod; closed.** The underlying CC-08 (raw `useEffect` fetch, not react-query) remains as a separate code-quality note, independent of this now-closed symptom.

### OBS-G03 — "4 orders" label for 4 units of one item (P3 copy)

CartBar reads "4 **orders**" for qty-4 of a single line. Should likely be "items" (one order line). Cosmetic.

---

## Observations (not bugs, product's call)
- Guest storefront **defaults to dark theme** on first load (`data-theme=dark`). Feranmi prefers light globally; for a guest storefront this is typically a system/device default and out of my scope — flagging only so product can confirm intent.

## Priority fix list
1. **G01 (P2)** — the menu not-found mapping. One-line fix, high user-facing value, central to the empty-DB journey. **Fix before guest launch.**
2. **CC-08 (P2 debt)** — decide whether the guest data hooks should move to react-query per rule §7 (also resolves OBS-G02); or formally carve out the poll-based guest as an allowed exception.
3. **CC-04–07, OBS-G03 (P3)** — code-quality/polish, post-MVP.

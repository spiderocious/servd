# Guest — scratch findings (raw, consolidated into report after run)

## Confirmed wiring
- App on :5273 hits **:8091** (HAR verified). `VITE_USE_MOCK=false` honored. Real backend.
- Entry E-01 PASS, E-02 PASS (Go disabled when empty).

## BUG-NEW-G01 — Invalid/inactive table code shows "connection" error, not "Table not found" (P2)
**File:** `apps/guest/src/data/use-cart.ts:102` (useMenu catch)
**API code:** `SV-MENU-ERR-0005` · HTTP **403** · `severity: "forbidden"`
**Observed:** navigate `/A12B34` (any wrong/expired/paused code) → screen shows **"Couldn't load the menu / We couldn't load the menu. Check your connection and try again."** with buttons **[Try again] [Scan or enter a code]**. "Try again" re-fires GET → 403 again → stuck in a loop.
**Expected:** the not-found UI — heading **"Table not found"** with **[Scan QR code again] [Enter a different code]** (the correct recovery for a bad code).
**Mechanism:** `const notFound = err instanceof ApiError && (err.isNotFound() || err.status === 404)`. `isNotFound()` is `severity==='not-found'` only. Backend DELIBERATELY returns **403 / severity:forbidden** for every invalid/inactive guest token (anti-enumeration — documented in backend QA handoff §6 + gaps GAP; `isNotFound()` is false, status is 403 not 404 → falls through to the `network` branch). Confirmed live: `menu/x`, `menu/A`, `menu/999999999999` ALL → 403 `SV-MENU-ERR-0005`. Only a path-traversal `../etc` gives 404. So for EVERY realistic bad code the "Table not found" branch is dead code.
**Impact:** the guest's single most common error (mistyped/expired/paused table code) is mislabeled as an internet problem and the offered recovery ("Try again") can never succeed; the correct "Enter a different code" path is never shown. Primary from-zero/empty-DB guest journey is broken at the first wrong code.
**Fix:** map the backend's forbidden/inactive-link code to not-found UX. e.g. `const notFound = err instanceof ApiError && (err.isNotFound() || err.status === 404 || err.code === 'SV-MENU-ERR-0005' || err.isForbidden())`. (ApiError exposes `.code`, `.isForbidden()`.) Backend 403-not-404 is intentional/documented, so the FE must own the mapping.
**Evidence:** screenshots `M-02-BUG-generic-error-for-invalid-code.png`; HAR shows GET /menu/A12B34 → 403 (host :8091).

## OBS-G02 — Duplicate menu fetch on load (P3, dev-only?)
`GET /api/v1/menu/:code` fires **2–3×** per load (two OPTIONS + two/three GET 403). Likely React 18 StrictMode double-invoke in dev (useEffect in useMenu, not react-query). Confirm whether it persists in a production build; if StrictMode-only, downgrade/close. Still worth a note: useMenu is a raw useEffect+fetch, not react-query (rules §7 says react-query only) — see CC audit.

## To do next
- E-03..E-09 break-it inputs on entry (long/emoji/non-latin/`../`/`%00`/whitespace)
- E-S QR scanner (camera denial)
- MD /demo happy path (menu, meal, cart, call, theme, the double appearance control MD-10)
- M-05/M-07 genuine network-error vs offline
- CC source audit (incl. useMenu raw useEffect+fetch vs react-query rule; document.getElementById:112)

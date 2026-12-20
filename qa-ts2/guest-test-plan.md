# Test Plan — Guest app (`apps/guest`)

**Prepared:** 2026-12-20
**Pass:** QA ts2 (session `tech support 2 [739fa2]`) — the **empty-DB / from-zero** pass
**Persona:** `/Users/feranmi/codebases/2026/dockito/personas/qa-frontend.md` (persona-MAX, both modes)
**Under test:** `apps/guest/src/**` — unauthenticated storefront (table token in URL is the only credential)
**App URL:** http://localhost:5273  ·  **API:** http://localhost:8091 (real backend, `VITE_USE_MOCK=false`)
**Run cmd:** `cd web && VITE_USE_MOCK=false VITE_API_BASE_URL=http://localhost:8091 npx nx dev guest --port 5273`
**Screenshots →** `web/qa-ts2/screenshots/guest/`
**Backend DB:** `servd_qa2` — **FRESH / EMPTY (0 businesses)** → there are **no valid table codes**; every real code resolves to a dead token. This makes the guest **not-found / invalid-token / error** surface the primary target, plus the `/demo` fixture route (data always present) for the happy-path storefront.

---

## App map (from source)

| Route | Screen | Notes |
|---|---|---|
| `/` | `EntryScreen` (`features/entry/entry-screen.tsx`) | table-code input + "Scan QR" (in-app camera via `qr-scanner.tsx`). Submits → `/:code`. |
| `/demo` | `MenuScreen demo` | UI-only storefront on local fixture data — works on any build, no backend. |
| `/app/mock-checkout` | `MockCheckoutScreen` | dev hosted-checkout stand-in. |
| `/:code` | `MenuScreen` | the QR target. Resolves `GET /api/v1/menu/:code` (`EP.GUEST_MENU`). 4 RQ states handled in-screen. |
| `*` | → redirect to `/` | any unknown path falls back to entry. |

**Key data flows:** `useMenu(tableToken)` → `GET /menu/:code`; call reasons → `GET /ref/call-reasons` (`skipAuth`); cart in localStorage per-token; order/pay/track + waiter-call are poll-based (no guest SSE).

**Menu screen states (lines 124–183):** `loading` → `<MenuSkeleton>`; `error` with `errorKind==='not-found'` → **"Table not found"** (Scan again / Enter different code); `error` otherwise → **"Couldn't load the menu"** (Try again / Scan or enter). Success → header + popular + category grids + Call-Waiter FAB + cart bar.

---

## Pre-flight

1. Backend up: `curl http://localhost:8091/healthz` → `{...status:"ok"}`.
2. Confirm empty DB signal: `GET /api/v1/menu/ANYCODE` → not-found envelope (`SV-MENU-ERR-*` / `SV-ORD-ERR-0024`).
3. Confirm public call reasons exist even on empty DB: `GET /api/v1/ref/call-reasons` → platform defaults (Order more, Ask a question, Extra plates, Something else).
4. Start guest dev server on :5273, confirm `curl -s http://localhost:5273 | head -3`.
5. `agent-browser close --all` then `open http://localhost:5273`.
6. Confirm the app is hitting :8091 (not mocks): HAR-record first menu load, assert request URL host is `localhost:8091`.

---

## E — Entry screen (`/`)

**File:** `features/entry/entry-screen.tsx`

| ID | Test | Expected | How to verify |
|----|------|----------|---------------|
| E-01 | Entry renders | ServdMark + "Welcome" h1 + "Scan the QR code…" copy + Scan button + code input + "Go to menu" | `eval "document.body.innerText"`; screenshot `guest-entry.png` |
| E-02 | "Go to menu" disabled when empty | button `disabled` while input blank/whitespace | `is enabled` on submit button; type spaces → still disabled |
| E-03 | Valid-looking code navigates to `/:code` | URL → `/<code>`; menu screen mounts (then not-found on empty DB) | fill `A12B34`, click Go, `get url` |
| E-04 | Code is trimmed + leading slashes stripped | `  /A12  ` → navigates to `/A12` | fill `  /A12  `, submit, `get url` |
| E-05 | Enter key submits (enterKeyHint=go) | same as clicking Go | fill, press Enter, `get url` |
| **Break-it inputs** |||
| E-06 | Very long code (500 chars) | no crash; navigates (URL-encoded) or stays; app still responsive | fill 500×`A`, submit, `eval innerText` not blank |
| E-07 | Emoji / non-Latin code (`🍔表A`) | no crash; `encodeURIComponent` keeps URL valid | fill, submit, `get url`, `errors` empty |
| E-08 | Code with URL-breaking chars (`../../x`, `?a=1#b`, `%00`) | no route escape, no crash, no raw unescaped nav | fill each, submit, `get url`, `errors` |
| E-09 | Whitespace-only code | no navigation (goToCode returns on empty clean) | fill `"   "`, submit, `get url` stays `/` |

### E-S — QR Scanner (`qr-scanner.tsx`)
| ID | Test | Expected | How to verify |
|----|------|----------|---------------|
| E-S1 | Tap "Scan QR code" opens scanner | camera view / scanner UI replaces entry | click Scan, `eval innerText`, screenshot |
| E-S2 | Camera permission denied (headless/no cam) | graceful message or fallback, **not** a blank/crash | observe; `errors`; screenshot `guest-scanner-nocam.png` |
| E-S3 | Close scanner returns to entry | "Welcome" visible again | find Close, click, `eval innerText` |

---

## M — Menu screen, empty-DB / error surface (`/:code`) — **primary spine**

**File:** `features/menu/menu-screen.tsx`

| ID | Test | Expected | How to verify |
|----|------|----------|---------------|
| M-01 | Loading state on navigate | `<MenuSkeleton>` shows before response | screenshot immediately after navigate `guest-menu-loading.png` |
| M-02 | **Invalid code → "Table not found"** (empty DB) | not-found error UI: heading "Table not found" + "Scan QR code again" + "Enter a different code" | navigate `/A12B34`, wait networkidle, `eval innerText` grep "Table not found"; screenshot `guest-menu-notfound.png`; capture `SV-*` from HAR |
| M-03 | not-found: "Enter a different code" → `/` | returns to entry | click it, `get url` = `/` |
| M-04 | not-found: "Scan QR code again" → scanner | scanner opens (setRescanning) | click it, `eval innerText`/screenshot |
| M-05 | Non-not-found error → "Couldn't load the menu" | generic error UI + "Try again" + "Scan or enter a code" | network-route `*/api/v1/menu/*` → 500, reload, `eval innerText`; screenshot `guest-menu-error500.png` |
| M-06 | "Try again" refetches | menu.reload fires a new GET | HAR: 2nd `GET /menu/*` after click |
| M-07 | Network failure (offline) on menu load | error UI, not infinite spinner / blank | `network route "*/api/v1/menu/*" --abort`, reload, screenshot `guest-menu-offline.png`; **flag if spinner never clears** |
| M-08 | Error envelope `SV-*` surfaced sanely | `menu.errorMessage` shown is human copy, not raw JSON/trace | read error body text |

---

## MD — Menu screen, happy path via `/demo` (fixture data)

The only route that renders a full storefront on this empty backend.

| ID | Test | Expected | How to verify |
|----|------|----------|---------------|
| MD-01 | `/demo` renders storefront | restaurant name header + Popular + category grids + Call-Waiter FAB | navigate `/demo`, `eval innerText`; screenshot `guest-demo-menu.png` |
| MD-02 | Category pills scroll to section | clicking a pill scrolls to `#menu-<id>` | click pill, observe; note `selectCategory` uses `document.getElementById` (CC audit) |
| MD-03 | Open an item → MealView overlay | meal sheet opens with variations/sides/qty | click item card, `eval body.childElementCount`, screenshot `guest-demo-meal.png` |
| MD-04 | Add to cart → CartBar appears | FAB + CartBar with order count once count>0 | add item, close, assert CartBar visible |
| MD-05 | Open cart → CartPanel | cart overlay lists lines + totals; money in ₦ whole-naira | open cart, screenshot `guest-demo-cart.png`; verify money format (no float drift, `formatNaira`) |
| MD-06 | Qty / variation boundary (qty 0, huge qty) | sane clamping; no NaN totals | push qty extremes in MealView |
| MD-07 | Call-waiter form opens; reasons load | CallForm lists reasons from `/ref/call-reasons` (or empty-safe) | open call, `eval innerText`; HAR for `ref/call-reasons` |
| MD-08 | Call-waiter demo has no backend token | demo passes `undefined` token to `useWaiterCall` → request path safe (no crash) | submit call on `/demo`, `errors` empty |
| MD-09 | Theme toggle (sun/moon) flips theme | light ⇄ dark; persists on reload | click toggle, reload, assert theme |
| MD-10 | **Two appearance controls** (ghost toggle + "Appearance" btn) | verify both; flag that "Appearance" button always shows `<Sun>` even in dark (line 205) | screenshot both themes; **bug-to-verify** |

---

## Cross-cutting audit (Mode 2 — source) — to run + confirm

Conventions for THIS repo (from `web/rules.md`): **zero Tailwind in `apps/*/src/features/**`**, icons via `@icons` (never `lucide-react`/`@remixicon` direct), **react-query only** for data, no cross-app imports, no raw hex, `ROUTES`/`EP` constants (never inline paths), mutations have `onError`. (Meemaw `<Show>/<Repeat>` lives in `@servd/ui`, not required in screens — screens use native JSX + layout primitives.)

| Check | Command (scoped to `apps/guest/src/features`) |
|---|---|
| Tailwind in screens | `grep -rnE "className=\"[^\"]*(flex|grid|gap-|bg-|text-|p-|m-|rounded)" apps/guest/src/features --include="*.tsx"` → expect none (lint-ERROR area) |
| Raw hex | `grep -rnE "bg-\[#|text-\[#|border-\[#|#[0-9a-fA-F]{6}" apps/guest/src/features --include="*.tsx"` |
| Direct icon imports | `grep -rn "from 'lucide-react'\|@remixicon/react" apps/guest/src --include="*.tsx"` → expect none |
| DOM queries in components | `grep -rn "document.getElementById\|document.querySelector" apps/guest/src/features --include="*.tsx"` → **known:** `menu-screen.tsx:112` scrollIntoView (note severity) |
| Inline API paths | `grep -rnE "fetch\(|/api/v1" apps/guest/src/features --include="*.tsx"` → must use `EP.*` via apiClient |
| `any` / `console.log` | `grep -rn ": any\|as any\|console\.log" apps/guest/src --include="*.ts*"` |
| Mutations w/o onError | hooks in `apps/guest/src/data/*.ts` — check `useWaiterCall`, `use-cart`, `use-order-track` for error handling |
| Cross-app imports | `grep -rn "apps/\(owner\|kitchen\|waiter\|admin\)" apps/guest/src` → expect none |

---

## Execution order
1. Pre-flight (API probes + confirm :8091 wiring in HAR).
2. Entry screen E-01…E-09 (+ scanner E-S).
3. Menu error spine M-01…M-08 (the empty-DB story).
4. `/demo` happy path MD-01…MD-10.
5. Cross-cutting grep audit (confirm each in source).

## Result legend
PASS (verified in browser) · FAIL (+ **BUG:** with `SV-*` code if API-driven) · SKIP (couldn't capture) · BLOCKED (prereq broken).
Severity: P0 app-breaking · P1 core flow broken · P2 degraded UX · P3 code-quality/polish.

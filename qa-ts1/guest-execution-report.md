# QA Execution Report — Guest app (TS1 pass)

**Date:** 2026-12-20
**Tester:** TS1 [eebbc5] (independent pass #1)
**Env:** guest dev :5173 (`VITE_USE_MOCK=false`, `VITE_API_BASE_URL=http://localhost:8090`), seeded `servd_dev` (214 businesses)
**Backend:** real Go backend on :8090 (shared, started by coordinator)
**Auth:** OTP dev-mode, fixed code `000000`
**Screenshots:** `web/qa-ts1/screenshots/guest/`
**Status:** PARTIAL — backend :8090 went down mid-run (not caused by this pass; read/GET traffic only). Resuming when it returns.

---

## Summary

| Phase | Passed | Failed | Blocked | Skipped |
|-------|--------|--------|---------|---------|
| Entry / bad-code (Mode 1) | 2 | 1 | — | — |
| Cross-cutting (Mode 2) | clean | — | — | — |
| Menu / cart / pay / calls (Mode 1) | — | — | many | — |

**Blocked remainder:** backend :8090 outage (see Pre-flight Notes). The full menu→cart→pay→call sweep (break-it inputs, money math, empty states, error/loading states) is pending the backend's return.

---

## Pre-flight Notes

- Backend :8090 healthy at session start (healthz 200; OTP dev-mode confirmed; `/plans` seeded).
- **Guest Vite had to start with `--bypass-lock`** — Vite 8's `vite:command-lock` plugin blocked a 2nd dev process for the `guest` project (TS2's guest Vite was already holding the lock at :5273). Not a product bug; a dev-tooling coordination note for running two passes on the same project. Started clean on :5173 against :8090.
- **Mid-run outage:** after the bad-code test, `:8090` stopped responding (nothing bound to the port, 3 refusals/6s). This pass sent only reads/GETs — the outage coincides with a coordinator-side restart (CORS widen requested). Flagged to coordinator; not a frontend finding.

---

## Entry screen — `/`

**File:** `apps/guest/src/features/entry/entry-screen.tsx`

| ID | Result | Notes |
|----|--------|-------|
| GE1-01 | **PASS** | Renders "Welcome / Scan the QR code… / Scan QR code / Table code input / Go to menu". |
| GE1-02 | **PASS** | "Go to menu" is correctly **disabled** until a code is entered (verified disabled→enabled on input). |
| GE1-03 | **FAIL** | **BUG (G01, confirmed):** bad table code mis-handled as a connection error + dead-end retry. See below. |

### GE1-03 — G01 independently CONFIRMED on seeded :8090

**Repro:** entry → type `BADCODE123` → "Go to menu" → navigates to `/BADCODE123` → renders the **network-error** UI: *"Couldn't load the menu / We couldn't load the menu. Check your connection and try again. / [Try again]"*. HAR showed repeated `GET /api/v1/menu/BADCODE123` to :8090 (+ OPTIONS preflights). Clicking **Try again** re-shows the same screen (dead-end loop).

**Why it's a bug:** a bad/invalid table code is a *user error* ("table not found / re-enter"), not a connection problem. The copy tells the user to "check your connection" (misleading) and "Try again" re-fires the same doomed request. The correct not-found UI exists in the code but is only reachable on a real 404 — the backend returns **403 `SV-MENU-ERR-0005`** (deliberate anti-enumeration: bad vs inactive-real token must be indistinguishable, so never 404), which the FE maps to the network arm.

**Matches coordinator ledger G01** (TS2 source). Referencing G01 — not re-numbered. Fix is FE-only (map forbidden/`SV-MENU-ERR-0005`→not-found in `use-cart.ts`); backend 403 is correct, do not change.

**Screenshots:** `entry-initial.png`, `badcode-result.png`.

---

## Entry screen — break-it inputs (Mode 1, adversarial)

Table-code field, each value filled + submitted; checked for crash (blank body / React error) + XSS reflection:

| ID | Input | Result | Notes |
|----|-------|--------|-------|
| GE1-10 | 500 × "A" | **PASS** | No crash, no JS errors. Whole string routed to URL + hit the G01 403 path. Field has **no `maxLength`** (`maxlen=-1`) — minor input-hygiene nit (a table code is short; no cap). |
| GE1-11 | emoji `🔥🍔😀💀🎉` | **PASS** | No crash. |
| GE1-12 | non-Latin `日本語テスト코드` | **PASS** | No crash. |
| GE1-13 | path traversal `../../../etc/passwd` | **PASS** | No crash; treated as a code (→403 path). |
| GE1-14 | SQLi `'; DROP TABLE tables;--` | **PASS** | No crash. |
| GE1-15 | XSS `<script>alert(1)</script>` | **PASS** | **Escaped / not reflected** — React default escaping holds. No XSS. |
| GE1-16 | whitespace-only `"   "` | **PASS** | "Go to menu" stays **disabled** (input trims). Correct. |

**Verdict:** entry screen is robust — zero crashes across all adversarial inputs, XSS-safe. Matches TS2's guest break-it result. Only functional bug on this screen is **G01** (bad-code mis-messaging), above. The `maxLength` absence is a P3 nit, not filed as a blocker.

---

## Cross-Cutting Audit (Mode 2 — source)

Guest `apps/guest/src/features/**`:

| Check | Result |
|-------|--------|
| Tailwind utilities in screens (rules.md §3: zero) | **0** ✅ |
| Direct `lucide-react` imports (must use @icons) | **0** ✅ |
| `console.log` left in | **0** ✅ |
| `any` / `as any` | **0** ✅ |
| `useMutation` without `onError` | none flagged |
| Raw `document.querySelector/getElementById` in screens | see ledger CC (TS2 flagged `getElementById` for category scroll — a persona Mode-2 nit) |

Note: TS2's **CC-08** (guest data hooks use raw `useEffect`+apiClient polling instead of react-query) is a real architecture/debt observation per rules.md §7 — not re-verified here; defer to reconciliation.

---

## Pending (blocked on :8090 return)

- Valid table code → menu renders (success state) + menu loading/skeleton state + empty-menu state.
- Cart: add/remove items, quantity boundaries, money math exactness (no float drift), huge quantities.
- Break-it inputs on any guest free-text (table code, call-waiter note): 500-char / emoji / non-Latin / `../` traversal / whitespace-only → expect zero crashes.
- Pay flow (guest order pay) + mock-checkout path.
- Waiter-call form: submit, track, cancel; error + empty states.
- SSE/poll behavior on the menu.

---

## Screenshots Taken

| File | Description |
|------|-------------|
| `entry-initial.png` | Guest entry screen, initial |
| `badcode-result.png` | Bad-code "Couldn't load the menu" network-error screen (G01) |

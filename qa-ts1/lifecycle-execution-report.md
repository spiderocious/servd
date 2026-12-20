# TS1 [eebbc5] — Live order + call lifecycle (guest→kitchen→waiter, SSE)

**Date:** 2026-12-20 · **Backend:** :8090 (live servd_dev @ v26) · guest :5173, kitchen :5175, waiter :5176 — all mock=false. Per coordinator directive (1): seed through the REAL guest/owner UI where practical, API-seed only setup the UI can't reach quickly.

## Setup (what was seeded, and how)
Business **TS1 Owner Rig** (`f334acae…`), branch **Main** (`50a6cdb8…`):
- **Menu group "QA Dinner"** + category "Mains" + item **"Jollof Rice & Chicken" ₦3,500 (prep 15m)** — API-seed (owner UI menu builder kept crashing the browser rig; menu is setup, not the flow under test). Then **published via `PATCH /owner/menu-groups/:id {live:true}`** — a newly-created group defaults to `live:false` and the guest menu 404s (`SV-MENU-ERR-0004`) until published.
- **Table "T1"** (seats 4) — created through the **owner UI** ("Tables & QR" → New table → Add table → `POST /owner/tables` **201**, confirms O04 fix). QR token `t_7YupVpd5tj7kHD3q` via `GET /owner/tables/:id/qr`.

## Order lifecycle — guest → kitchen (via UI + SSE)
| Step | How | Result |
|------|-----|--------|
| Guest menu renders | guest UI `http://localhost:5173/t_7YupVpd5tj7kHD3q` | **PASS** — "TS1 Owner Rig", Popular/Mains, "JOLLOF RICE & CHICKEN ₦3,500.00 · 15 min", Call-waiter button. |
| Add to cart → checkout | guest UI (tap item → stepper → Add to cart → Checkout → basket w/ subtotal) | **PASS** — "Your basket / Jollof ₦3,500 / Subtotal ₦3,500 / Taxes & fees calculated after you send". |
| Place order | guest UI "Send order" → `POST /orders/:token` **201 SV-ORD-OK-0001** | **PASS** — "Order sent to the kitchen / 1 item · ₦3,500.00". ref e.g. SV-KHJEFN, status **incoming**. |
| Auto-advance incoming→preparing | worker tick (`AutoAdvanceDue`, 30s window) | **PASS** — orders flip to **preparing**; guest tracker `GET /orders/ref/:ref/track` reflects it. |
| Ticket appears on kitchen board | kitchen UI `/kitchen/display` (authed staff) | **PASS** — "Preparing 2 · Table T1 · SV-KHJEFN · 1× Jollof Rice & Chicken · live prep timer · [Mark ready]". |
| **SSE live** | kitchen board | **PASS** — `GET /api/v1/stream` **200** (realtime channel connected). |
| Ticket transition | kitchen UI "Mark ready" → `POST /staff/tickets/:id/ready` **200** | **PASS** — board updates **Preparing 1 / Ready 1**; ticket moves columns. |

## Call lifecycle — guest → waiter
| Step | How | Result |
|------|-----|--------|
| Guest raises call | guest UI "Call waiter" → reason picker ("Order more / Ask a question / Extra plates / Something else") → pick "Extra plates" → confirm → `POST /calls/:token` **201** | **PASS** — guest sees "On the way". |
| Call reaches staff | `GET /staff/branches/:branch/calls` | **PASS** — 1 call, **status "waiting"**, reason "Extra plates" (`SV-CALL-OK-0003`). |
| Accept | `POST /staff/calls/:id/accept` **200 SV-CALL-OK-0004** | **PASS** — status → **accepted**. |
| Resolve | `POST /staff/calls/:id/done` **200 SV-CALL-OK-0006** | **PASS** — status → **done**; waiting count back to 0. |

## Verdict
**The core go-live lifecycle is sound end-to-end.** Guest order → incoming → (worker) preparing → kitchen ticket → mark-ready → Ready; and guest call → waiting → accept → done. SSE stream connected on the kitchen board. Prices/timers render correctly; tenant scoping holds.

## Rig notes (not product bugs)
1. **Tenant mismatch (my setup error, caught via DB):** my first kitchen staff belonged to a *different* business (`ffd9614b`, "TS1 Staff Rig") than the table/menu (`f334acae`, "TS1 Owner"). The staff board correctly returned **0** — tenant scoping working as designed (backend rule #6). Fixed by creating a Kitchen-role staff under `f334acae`. Flagging only to explain the earlier "0 tickets" — **no product bug**; I verified via `psql` that the orders existed and were correctly branch-scoped before concluding.
2. Guest menu route is `/:code` (the QR physical URL `getservd.io/t/<token>` differs from the FE route) — loading `/t/<token>` on the FE hits the catch-all → Landing.
3. Browser rig instability on multi-step owner forms (menu builder) → API-seeded that setup.

## Minor finding (P3) — misleading guest copy for "no live menu"
When a table resolves but has **no published/live menu**, the backend returns `SV-MENU-ERR-0004` ("No menu is available right now.") but the guest UI shows **"Table not found / That table code isn't valid. It may have expired…"**. That copy is wrong for this case — the table IS valid; there's just no live menu. Suggest distinct copy for `SV-MENU-ERR-0004` vs `CodeBadToken`.

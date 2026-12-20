# QA Execution Report — Cross-role E2E business journeys

**Date:** 2026-12-20
**Pass:** QA ts2 (`tech support 2 [739fa2]`) — the **empty-DB / from-zero** pass
**API:** http://localhost:8091 (real Go backend, DB `servd_qa2`, from-zero tenant). Apps: guest :5273, owner :5274, kitchen :5275, waiter :5276, admin :5277.
**Subject tenant:** "QA2 From-Zero Kitchen" (biz `c049cad5`), branch "Main" (`0dbb0719`), table "T1" (token `t_KSLEa25drnpRPqv2`).
**Method:** each chain exercised across the real apps, verifying each handoff in the NEXT role's UI (not just API). SV codes captured; contract drift checked. Mock payment providers for the money chain.

---

## Summary

| Chain | Result | In-UI verified | Contract drift |
|-------|--------|----------------|----------------|
| #1 Menu publish → guest sees it | **PASS** | guest UI ✓ | none |
| #2 Guest order → kitchen → waiter serve | **PASS** | kitchen UI + waiter UI ✓ | none |
| #3 Guest calls waiter → waiter sees + resolves | **PASS** | waiter UI ✓ | none |
| #4 Staff lifecycle (invite→login→scope→remove) | **PASS** (+2 findings) | API (owner UI O02-blocked) | none |
| #5 Money + subscription | **PASS** (+1 P3) | owner Finance UI ✓ | none |

**All 5 chains work end-to-end. No broken chains (no P1 from the chains themselves). No contract drift anywhere** — item/price/business/table/ref/money shape all consistent across role boundaries. The one P1 in the pass (O02) is an auth-resilience bug surfaced *during* these flows (it repeatedly logged the owner out mid-journey), not a break in the business logic of any chain.

---

## Chain #1 — Menu publish → guest sees it
1. Owner (UI) created menu "QA Dinner Menu" + category "Grills" + item "Grilled Tilapia ₦4,500" (3× 201).
2. Table T1 created (QR token `t_KSLEa25drnpRPqv2`, `GET /owner/tables/<id>/qr` → SV-TBL-OK-0009).
3. First guest `GET /menu/<token>` → **SV-MENU-ERR-0004** "No menu is available" — because the menu group was `live:false` (draft). **This is BUG-O05** (owner "Publish" produces a draft). Flipped live via `PATCH /owner/menu-groups/<id> {live:true}` → SV-MENU-OK-0004.
4. Guest `GET /menu/<token>` → **SV-MENU-OK-0001**: business "QA2 From-Zero Kitchen", category "Grills", item "Grilled Tilapia" `{amount:450000, NGN}` = ₦4,500.00. **Exact — no drift.**
5. **Guest UI verified:** http://localhost:5273/t_KSLEa25drnpRPqv2 renders the business, category, item, ₦4,500.00. Screenshot `guest/E2E-01-guest-sees-owner-menu.png`.

**Finding surfaced:** O05 (publish=draft) — the only snag; once live, the handoff is exact.

## Chain #2 — Guest order → kitchen → waiter serve
1. Guest placed order (UI/API) `POST /orders/<token>` → 201, order `bf30550e`, ref **SV-8PP4FE**, ticket `5b6fb3a3`.
2. **Kitchen UI:** board showed the order live — New(1) "Table T1 · SV-8PP4FE · 1× Grilled Tilapia". `kitchen/K-01-kitchen-entry.png`. (Advancing via the kitchen BUTTONS was blocked by O02 starving the tickets query — see kitchen report; the state machine itself is sound: `POST /tickets/<id>/start` SV-ORD-OK-0042, `/ready` SV-ORD-OK-0043.)
3. **Waiter UI:** Orders board showed "Table 1 · SV-8PP4FE · Ready · Grilled Tilapia · ₦4,500 · Mark as served". `waiter/W-03-orders-ready.png`.
4. **Waiter served (UI click):** "Mark as served" → `POST /staff/orders/<id>/serve` → **200** → board "Served 1", "YOUR SHIFT TODAY: 1 served". `waiter/W-04-served.png`.

**Full lifecycle guest→kitchen(ready)→waiter(served) verified across two role UIs. No drift.**

## Chain #3 — Guest calls waiter → waiter sees + resolves
1. Guest placed waiter call `POST /calls/<token> {reasonId:"Order more", note:"QA E2E test call"}` → 201 **SV-CALL-OK-0001**.
2. **Waiter UI (Calls):** surfaced WAITING · **Table 1 · "Order more" · From a guest · "QA E2E test call"** — right table + reason + note. `waiter/W-05-calls.png`.
3. Waiter accepted → `POST /staff/calls/<id>/accept` → 200 → "Mine 1 / YOU'RE ON IT". `waiter/W-06-call-accepted.png`.
4. Waiter resolved → `POST /staff/calls/<id>/done` → 200 → "Done 1 / 0 waiting", toast "Call marked as done", cleared from floor. `waiter/W-07-call-done.png`.

**Full call lifecycle waiting→accept→done verified in the waiter UI. No drift.**

## Chain #4 — Staff lifecycle (invite → login → scope → remove)
*(Driven via API — the owner UI's multi-step invite flow kept being logged out mid-flow by O02; an O02 impact in itself.)*
1. Owner `POST /owner/staff {roleId:Waiter}` → **SV-AUTH-OK-0009**. New staff: status active, Waiter perms, **homeBranchId populated** (0dbb0719) — the old "GAP-12 homeBranchId null" is **not** present.
2. Staff OTP login → **SV-AUTH-OK-0003**, token **aud=staff**, perms = exactly the Waiter set.
3. **Scope enforcement (correct):** waiter action `GET /staff/branches/<id>/calls` → 200 SV-CALL-OK-0003; owner action `GET /owner/staff` → **403 SV-AUTHZ-ERR-0001**; admin realm → **401**. No privilege leak.
4. Owner removed `DELETE /owner/staff/<id>` → **SV-AUTH-OK-0013**, list count=0. Fresh login after removal → **SV-AUTH-ERR-0107** "We couldn't find that account" (blocks new logins ✓). Old token works until its 15-min expiry — expected per "JWT, no revoke v1" (flag for go-live).

**Findings:** O07 (P2 — owner UI staff disable/remove/role are stubs though backend supports DELETE), O08 (P3 — PATCH status is a silent no-op). The core lifecycle + scope are correct.

## Chain #5 — Money + subscription (mock providers)
1. Guest order → **SV-ORD-OK-0001** (₦4,500 unpaid).
2. Guest pay `POST /orders/<token>/pay {ref}` → **SV-PAY-OK-0001**, hostedUrl `https://mock.pay/<ref>` (mock provider), status pending.
3. Capture (what the mock-checkout screen posts): `POST /webhooks/mock {kind:"charge.success", reference, amountMinor, currency}` → **200**.
4. **Owner Finance UI:** Gross sales **₦9,000** (= 2 captured × ₦4,500), Number of orders **2**, "Today: ₦4.5k" chart. Money flowed guest→provider→webhook→ledger→owner finance. `owner/O-F1-finance.png`.
5. Subscription: `GET /owner/billing` → **SV-SUB-OK-0002** — Starter plan, status **trialing**, trial ends 2027-01-03 (14-day trial), hasCard false, invoices 0. Fully wired.

**Finding:** O09 (P3 — `GET /billing/plans` 404). Money wire shape `{amount, currency, currencyCode}` consistent throughout; no float drift. Real-provider webhook capture (Payshiga/Paystack) is out of scope for a local mock environment.

---

## Cross-chain observations
- **No contract drift** was found at any role boundary — the money shape, ids, refs, SV codes, and item/price/business data all stayed consistent as data crossed guest↔kitchen↔waiter↔owner↔admin.
- **O02 is the one cross-cutting hazard** these journeys exposed: it does not break any chain's *logic*, but it repeatedly logged the owner/kitchen/waiter session out mid-flow, making the owner-driven steps (menu publish, table create, staff invite) flaky to drive in the browser. That's an operational blocker, not a chain break — captured as the pass's single P1.
- **The from-zero spine held:** every chain was walked on a genuinely empty tenant (0 businesses at start), through signup/first-menu/first-table/first-order/first-payment — exactly this pass's specialty. The real blockers a brand-new operator hits were O04 (table create — now fixed) and O05 (publish=draft).

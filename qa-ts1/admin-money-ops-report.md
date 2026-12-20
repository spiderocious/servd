# TS1 — Admin Money Ops execution report

**Agent:** TS1 [eebbc5] · **Date:** 2026-12-20 · **Target:** admin console :5177 (real-API) + live local API :8090 / servd_dev
**Scope:** `/admin/money` — Issue refund + Retry payout. Report-only; no app/backend/config code changed.
**Precondition seeded via the REAL guest-pay flow** (coordinator directive), captured payment verified in Postgres.

---

## Setup — captured payment via the real guest UI (not API-seeded)

Full guest→capture flow driven through the browser (session `ts1-guest`, real-API confirmed by `GET /menu/:token` hitting :8090):

| Step | UI action | Network | Result |
|---|---|---|---|
| 1 | Open table menu, add "Jollof Rice & Chicken", **Send order** | `POST /orders/:token` **201** | order **SV-8WBJY7** placed |
| 2 | **Pay now** | `POST /orders/:token/pay` **201** | pending payment **SV-PAY-XNVG6K4H**, launched mock checkout |
| 3 | Mock checkout → **Pay ₦3,500.00** | `POST /webhooks/mock {kind:charge.success}` **200** | "Payment confirmed" |

**DB verification (authoritative):**
- `payments`: id `818e88f4-ea23-4beb-9466-f06edd64191a`, business `f334acae-…de78e`, **status `successful`**, amount_minor `350000`, provider `mock`.
- `orders` SV-8WBJY7: **payment_state `paid`**, status `preparing`.

→ A real, refundable captured payment. This is the exact precondition the admin refund path needs (`Refund` requires `status ∈ {successful, partial}`).

---

## Refund — `POST /admin/money/refund`

Admin: `qa-admin@servd.test` (super_admin, has `admin:money`). Logged in via UI (OTP `000000`, auto-submit on 6th digit).

### MO-01 — Partial refund (happy path) · **PASS**
- UI: Money ops → New refund → business + payment ids, **Amount ₦1,000**, reason → Review → **Issue refund** (ConfirmDialog, never auto-confirmed).
- `POST /admin/money/refund` **200**.
- **DB:** payment status `successful` → **`partial`**; `refund_lines` row **100000** (₦1,000); `SUM(refund_lines)=100000`.
- **Audit (Mongo):** `action: partial_refund`, `business_id: f334acae…`, `actor.role: admin:super_admin`, `where: admin-console`, `details.payment…`. ✔
- Confirm dialog shows amount + business + "moves real money and may be irreversible". ✔

### MO-02 — Over-refund guard (money-safety) · **PASS (guard) / finding on status code**
- After ₦1,000 refunded (₦2,500 remaining), attempted **₦3,000** refund (same payment) via UI.
- `POST /admin/money/refund` **500**.
- **DB unchanged:** still exactly **1** `refund_line` of `100000`, payment still `partial`. **No money moved.** The cumulative-ceiling invariant (`prior + amt > total → errRefundTooMuch`, read under `LockPaymentForUpdate`) held. ✔
- **FINDING — MO-F1 (P2, status-code semantics):** an over-refund is a *business-rule rejection*, but the admin service wraps **every** `money.Refund` error as `CodePersist = SV-ADMIN-ERR-0040` (`SevServerFault`, **HTTP 500**) — see `internal/modules/admin/admin.service.go` `IssueRefund` (`failDiag(CodePersist, "refund: "+err.Error())`). So "over-refund / already fully refunded / not refundable" all surface to the operator as a **server fault (500)** with the generic FE toast "Couldn't issue the refund" (`use-money.ts onError`). The operator can't tell an invalid request from a real outage, and a 500 reads as "try again / page the backend" when the correct action is "fix the amount". Recommend mapping the domain refund rejections (`errRefundTooMuch`, `errRefundNotRefundable`, `errRefundBadAmount`, `errRefundNotFound`) to 4xx codes with distinct identities so the UI can show an actionable message.

---

## Payout retry — `POST /admin/money/payout-retry`

Precondition: `RequeueFailedPayout` only requeues a payout in **`failed`** status (else `errPayoutNotRequeable`; missing → `errPayoutNotFound`). The mock provider only fails a transfer when scripted to `OutcomeFailure` (not reachable without a backend restart, which is out of scope), so the failed-payout fixture was **DB-seeded** (one `payouts` row, `status=failed`, business `f334acae`, ₦2,500) — the "setup the UI can't reach quickly" the coordinator authorized. Non-destructive insert; no process/config touched.

### MO-03 — Retry a non-existent payout (negative path) · **PASS (rejected) / same status-code finding**
- UI retry with a well-formed but non-existent payout id → Review → confirm.
- `POST /admin/money/payout-retry` **500** (`errPayoutNotFound` → `CodePersist`). Modal stays open; error toast fires; **no payout created** (`SELECT count(*) FROM payouts` unchanged). ✔
- Same **MO-F1** status-code issue applies (a not-found/not-requeuable payout is a 4xx condition surfaced as 500).

### MO-04 — Retry the seeded failed payout (happy path) · **PASS — full worker loop executed**
- UI retry with the real failed payout `cf43e565-…7840c` → Review → confirm.
- `POST /admin/money/payout-retry` **200**.
- **Audit (Mongo):** `action: payout_retried`, `details.payoutId: cf43e565…`, `actor.role: admin:super_admin`, `where: admin-console`. ✔
- **Real worker pipeline ran end-to-end** (`outbox_events`, both published):
  - `payout.payout.approved` @ 17:27:52 — the retry re-queued the payout (failed → approved + `EventPayoutApproved` enqueued).
  - `payout.payout.failed` @ 17:27:53 (~1s later) — the worker executed `RunApproved → executeOne`, the authoritative `available→payout` ledger hold **failed on insufficient available balance**, and the payout was re-failed with reason **"insufficient available balance at execution"**.
- **Interpretation:** this is a *positive* money-safety result. The admin retry genuinely re-entered the payout through the same ledger-safe worker path the owner/worker use (per RFC §7d.iii — admin never posts to the ledger directly), and the balance invariant correctly refused to pay out ₦2,500 a business with ~₦0 available balance doesn't have. Retry is reversible/idempotent-keyed at the FE (`crypto.randomUUID()` per action) and the DB stayed consistent throughout.

---

## Summary

| Case | Verdict |
|---|---|
| MO-01 partial refund happy path | **PASS** (payment→partial, refund_line + audit correct) |
| MO-02 over-refund guard | **PASS** (no money moved) — **MO-F1 (P2)** status-code semantics |
| MO-03 retry non-existent payout | **PASS** (rejected, nothing created) — MO-F1 |
| MO-04 retry failed payout happy path | **PASS** (requeued → worker executed → balance invariant held) |

**One new finding: MO-F1 (P2)** — admin money-ops business-rule rejections (over-refund, not-refundable, payout not-found/not-requeuable) are returned as **HTTP 500 `SV-ADMIN-ERR-0040` (server fault)** and shown with a generic toast, instead of an actionable 4xx. Data-safety is correct in every case; only the status-code/error-surfacing is off.

### Cleanup note (for Feranmi, not auto-removed)
servd_dev now carries TS1 money-ops test fixtures under business `f334acae-8790-4d77-bb25-dfce4b5de78e`:
- order **SV-8WBJY7** (paid) + payment **818e88f4-…191a** (`partial`, ₦1,000 refunded of ₦3,500) + 1 `refund_lines` row.
- seeded payout **cf43e565-…7840c** (`failed`).
- Mongo `audit_events`: `partial_refund` + `payout_retried` for this business.

---
name: CheckoutSummary
kind: component
status: stable
audience: [guest]
figma: 1:2066
since: 0.9.0
props:
  - { name: lines, type: "BasketLine[]", default: undefined }
  - { name: onQtyChange, type: "(key: string, qty: number) => void", default: undefined }
  - { name: subtotal, type: "string | null", default: undefined }
  - { name: taxes, type: "string | null", default: undefined }
  - { name: total, type: "string | null", default: undefined }
  - { name: onBack, type: "() => void", default: undefined }
  - { name: onCheckout, type: "() => void", default: undefined }
  - { name: checkoutLabel, type: string, default: "Checkout" }
  - { name: checkoutLoading, type: boolean, default: "false" }
  - { name: checkoutDisabled, type: boolean, default: "false" }
  - { name: error, type: "string | null", default: undefined }
  - { name: extra, type: ReactNode, default: undefined }
  - { name: className, type: string, default: undefined }
states: [default, loading, error, quote loading]
depends_on: [BasketPanel]
tokens: [--color-panel-bg, --color-page-bg, --color-border-subtle, --color-brand-primary, --color-text-primary, --color-text-muted, --font-display]
---

## What it is
The full-page order summary: "Back to basket" bar, "ORDER SUMMARY" title, lines with steppers,
Subtotal / Taxes (VAT) / Total and the brand Checkout button in a 600px centred column (full-width on
phone). Fixed full-screen overlay so the storefront state is kept underneath.

## Props
`lines`, `onQtyChange`, `subtotal`/`taxes`/`total` (pre-formatted; `null` → "—"), `onBack`, `onCheckout`
(+ `checkoutLabel`/`checkoutLoading`/`checkoutDisabled`), `error`, `extra` (e.g. a guest-name field).

## States
default · placing (loading) · error · quote loading.

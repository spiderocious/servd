import type { Money } from '@servd/core'

export type BillingCycle = 'monthly' | 'quarterly' | 'annual'

export type SubscriptionStatus = 'trialing' | 'active' | 'past_due' | 'paused' | 'cancelled'

export interface PlanView {
  id: string
  code: string
  name: string
  currency: string
  prices: Record<BillingCycle, Money>
  limits: Record<string, number>
  features: Record<string, boolean>
  // NOTE: the wire has no tagline / "included" bullets / add-ons — the picker derives them from
  // `limits` + `features` (see helpers/plan-copy.ts). Don't add them back here: only the mock had them.
}

export interface BillingView {
  subscriptionId: string
  status: SubscriptionStatus
  cycle: BillingCycle
  plan: PlanView
  price: Money
  provider: string
  hasCard: boolean
  trialEndsAt: string | null
  currentPeriodEnd: string | null
  pausedUntil: string | null
  cancelAtPeriodEnd: boolean
  failedCharges: number
  /** Billing contact email (#12). null ⇒ invoices fall back to the owner's account email. Shown as the
   * billing contact and used as the email for card-setup (the provider needs a deliverable address). */
  billingEmail: string | null
}

/** `POST /owner/billing/card/initiate` — where to send the owner to add a card. `authRef` is set
 * only when the provider tokenizes synchronously (the dev mock does); for a real PSP it arrives
 * later via webhook and this is empty, so the only step is to launch `hostedUrl`. */
export interface CardSetupView {
  hostedUrl: string
  reference: string
  authRef?: string
}

export interface InvoiceView {
  id: string
  amount: Money
  status: string
  periodStart: string
  periodEnd: string
  pdfRef: string | null
  createdAt: string
}

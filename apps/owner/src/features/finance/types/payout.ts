import type { Money } from '@servd/core'

export type PayoutStatus =
  | 'requested'
  | 'approved'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'rejected'

export interface PayoutAccount {
  id: string
  bankCode: string
  /** Masked by the backend — last 4 digits only. */
  accountNumber: string
  accountName: string
  verified: boolean
  isDefault: boolean
  createdAt: string
}

export interface Payout {
  id: string
  accountId: string | null
  amount: Money
  status: PayoutStatus
  providerRef: string | null
  receiptPdf: string | null
  failureReason: string | null
  createdAt: string
  completedAt: string | null
}

export interface PayoutBalance {
  available: Money
}

export interface Bank {
  code: string
  name: string
}

export interface NameEnquiry {
  accountName: string
  resolved: boolean
}

/** Step 1 of adding a payout account: nothing is saved yet; a code was emailed to the owner. */
export interface AddAccountChallenge {
  challengeId: string
  /** Masked owner email the code went to, e.g. `o***@gmail.com`. */
  email: string
  /** The provider-resolved account holder name. */
  accountName: string
  /** Seconds until the pending account (and its code) expires. */
  expiresIn: number
}

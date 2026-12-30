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

/** The restaurant's wallet balances (sprint 015). `available` is withdrawable; `pending` is card money
 * still clearing — the honest "In settlement" figure. `wallets` is the full list for a breakdown. */
export interface OwnerWallet {
  id: string
  accountNo: string
  ownerType: string
  ownerId: string | null
  kind: string
  type: string
  balance: Money
  status: string
  band: string
  createdAt: string
}

export interface OwnerWallets {
  available: Money
  pending: Money
  wallets: OwnerWallet[]
}

/** The restaurant's automatic-payout setting (sprint 015 §8a). When `enabled`, the worker sends the
 * cleared balance to `accountId` daily at `time` once it clears `minAmountMinor`. */
export interface AutoPayout {
  enabled: boolean
  accountId: string
  minAmountMinor: number
  time: string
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

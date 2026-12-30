/** A payout account as the backend returns it (account number is masked to the last 4 digits). */
export interface PayoutAccount {
  id: string
  bankCode: string
  accountNumber: string
  accountName: string
  verified: boolean
  isDefault: boolean
  createdAt: string
  /** When a newly added account can first receive a payout; null once it is usable. */
  readyAt: string | null
}

export interface Bank {
  code: string
  name: string
}

export interface NameEnquiry {
  accountName: string
  resolved: boolean
}

/** Step 1 of adding an account: nothing is saved yet; a code was emailed to the owner. */
export interface AddAccountChallenge {
  challengeId: string
  /** Masked owner email the code went to. */
  email: string
  accountName: string
  /** Seconds until the pending account (and its code) expires. */
  expiresIn: number
}

export interface PayoutPinStatus {
  isSet: boolean
  changedAt: string | null
}

/** scheme.auto_payout as the server returns/accepts it. Times are Lagos time. */
export interface AutoPayoutSetting {
  enabled: boolean
  accountId: string
  minAmountMinor: number
  time: string
  frequency: 'daily' | 'weekdays' | 'weekly'
  weekday: number
}

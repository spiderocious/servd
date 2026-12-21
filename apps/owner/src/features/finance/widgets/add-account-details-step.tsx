import { useEffect, useState } from 'react'
import { Button, Checkbox, FormField, Input, Row, Select, Spacer, Stack } from '@servd/ui'
import { useBanks, useResolveAccount, useStartAddPayoutAccount } from '../api/use-payouts'
import type { AddAccountChallenge } from '../types/payout'
import { useDebouncedValue } from '../utils/use-debounced-value'
import { ACCOUNT_DUPLICATE_CODE, apiErrorMessage, isApiErrorCode } from '../utils/api-error-message'

export interface AddAccountDetailsStepProps {
  onCancel: () => void
  /** Called once the server has re-validated the account and emailed the code. */
  onCodeSent: (challenge: AddAccountChallenge, makeDefault: boolean) => void
  /** Duplicates are surfaced as a toast, per the product call. */
  onDuplicate: (message: string) => void
}

/** Step 1 of adding a payout account: bank + account number (live name-enquiry) → "Continue" asks the
 * server to re-validate and email a code. Nothing is saved here. */
export function AddAccountDetailsStep({ onCancel, onCodeSent, onDuplicate }: Readonly<AddAccountDetailsStepProps>) {
  const banksQ = useBanks()
  const startM = useStartAddPayoutAccount()
  const banks = banksQ.data ?? []

  const [bankCode, setBankCode] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
  const [makeDefault, setMakeDefault] = useState(false)

  // Default the bank once the (provider-driven) list arrives, without touching a number already typed.
  useEffect(() => {
    if (!bankCode && banks[0]) setBankCode(banks[0].code)
  }, [bankCode, banks])

  const debouncedNumber = useDebouncedValue(accountNumber, 500)
  const settled = debouncedNumber === accountNumber
  const resolveQ = useResolveAccount(bankCode, settled ? accountNumber : '')
  const resolving = accountNumber.length === 10 && (!settled || resolveQ.isFetching)
  const resolved = resolveQ.data?.resolved === true
  const unresolved = accountNumber.length === 10 && settled && !resolveQ.isFetching && !resolved && (resolveQ.isError || resolveQ.data?.resolved === false)

  const hint = resolving ? 'Checking account…' : resolved ? resolveQ.data?.accountName : undefined
  const submitError =
    startM.error && !isApiErrorCode(startM.error, ACCOUNT_DUPLICATE_CODE) ? apiErrorMessage(startM.error) : undefined
  const fieldError = unresolved ? "Couldn't verify that account. Check the bank and number." : submitError

  function handleContinue() {
    startM.mutate(
      { bankCode, accountNumber, makeDefault },
      {
        onSuccess: (challenge) => onCodeSent(challenge, makeDefault),
        onError: (err) => {
          if (isApiErrorCode(err, ACCOUNT_DUPLICATE_CODE)) onDuplicate(apiErrorMessage(err) ?? 'That payout account has already been added.')
        },
      },
    )
  }

  return (
    <Stack gap={4}>
      <FormField label="Bank" htmlFor="bank">
        <Select id="bank" value={bankCode} onChange={(e) => setBankCode(e.target.value)} disabled={banks.length === 0}>
          {banks.map((b) => (
            <option key={b.code} value={b.code}>
              {b.name}
            </option>
          ))}
        </Select>
      </FormField>

      <FormField label="Account number" htmlFor="account-number" hint={hint} error={fieldError}>
        <Input
          id="account-number"
          inputMode="numeric"
          maxLength={10}
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
          placeholder="0123456789"
        />
      </FormField>

      <Checkbox
        label="Make this my default payout account"
        checked={makeDefault}
        onChange={(e) => setMakeDefault(e.target.checked)}
      />

      <Row gap={3} align="center">
        <Spacer grow />
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleContinue} disabled={!resolved || resolving} loading={startM.isPending}>
          Continue
        </Button>
      </Row>
    </Stack>
  )
}

import { useState } from 'react'
import { formatMoneyWhole } from '@servd/core'
import { Button, Input, Modal, OtpInput, Row, Spacer, Stack, Text, useToast } from '@servd/ui'
import { useRequestPayout } from '../api/use-payouts'
import { bankLabel } from './bank-label'
import type { PayoutAccount } from '../../../api/types'

interface RequestPayoutModalProps {
  open: boolean
  onClose: () => void
  defaultAccount: PayoutAccount | undefined
}

/** The request-payout flow: amount → confirm with the 4-digit payout PIN → the payout is on its way. */
export function RequestPayoutModal({ open, onClose, defaultAccount }: Readonly<RequestPayoutModalProps>) {
  const { toast } = useToast()
  const request = useRequestPayout()
  const [step, setStep] = useState<'amount' | 'pin'>('amount')
  const [amount, setAmount] = useState('')
  const [pin, setPin] = useState('')

  function reset() {
    setStep('amount')
    setAmount('')
    setPin('')
  }

  function close() {
    reset()
    onClose()
  }

  function toPin() {
    const minor = Math.round(Number(amount) * 100)
    if (!minor || minor <= 0) {
      toast('Enter an amount.', 'error')
      return
    }
    if (!defaultAccount) {
      toast('Add a payout account in Settings first.', 'error')
      return
    }
    setStep('pin')
  }

  function submit() {
    const minor = Math.round(Number(amount) * 100)
    request.mutate(
      { amountMinor: minor, accountId: defaultAccount?.id, pin },
      {
        onSuccess: () => {
          toast('Payout on its way', 'success')
          close()
        },
        onError: () => toast('Could not request the payout. Check your PIN and balance.', 'error'),
      },
    )
  }

  const dest = defaultAccount ? `${bankLabel(defaultAccount.bankCode)} ${defaultAccount.accountMasked}` : ''
  const amountLabel = amount ? formatMoneyWhole({ amount: Math.round(Number(amount) * 100), currency: 'NGN', currencyCode: 'NGN' }) : ''

  return (
    <Modal open={open} title="Request a payout" onClose={close}>
      {step === 'amount' ? (
        <Stack gap={4}>
          <Stack gap={2}>
            <Input
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ''))}
              placeholder="Amount (₦)"
              inputMode="decimal"
              aria-label="Payout amount"
              autoFocus
            />
            <Text size="sm" tone="text-muted">
              {defaultAccount ? `To ${defaultAccount.accountName} · ${dest}` : 'Add a payout account in Settings first.'}
            </Text>
          </Stack>
          <Row gap={2}>
            <Spacer grow />
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button onClick={toPin} disabled={!defaultAccount}>
              Continue
            </Button>
          </Row>
        </Stack>
      ) : (
        <Stack gap={4}>
          <Text tone="text-muted">
            Withdraw {amountLabel} to {defaultAccount?.accountName ?? ''}. Enter your payout PIN to confirm.
          </Text>
          <OtpInput length={4} value={pin} onChange={setPin} mask aria-label="Payout PIN" />
          <Row gap={2}>
            <Spacer grow />
            <Button variant="secondary" onClick={() => setStep('amount')}>
              Back
            </Button>
            <Button onClick={submit} loading={request.isPending} disabled={pin.length !== 4}>
              Confirm payout
            </Button>
          </Row>
        </Stack>
      )}
    </Modal>
  )
}

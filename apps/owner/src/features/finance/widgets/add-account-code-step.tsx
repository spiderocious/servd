import { useState } from 'react'
import { Button, OtpInput, ResendTimer, Row, Spacer, Stack, Text } from '@servd/ui'
import { useConfirmAddPayoutAccount, useResendAddAccountCode } from '../api/use-payouts'
import type { AddAccountChallenge } from '../types/payout'
import { useCountdown } from '../utils/use-countdown'
import { apiErrorMessage } from '../utils/api-error-message'

const RESEND_COOLDOWN_SECONDS = 30

export interface AddAccountCodeStepProps {
  challenge: AddAccountChallenge
  onBack: () => void
  /** The account was saved (the code was right). */
  onConfirmed: () => void
}

/** Step 2 of adding a payout account: the owner enters the code we emailed them. A wrong code shows an
 * inline error and saves nothing; the right one saves the account. */
export function AddAccountCodeStep({ challenge, onBack, onConfirmed }: Readonly<AddAccountCodeStepProps>) {
  const confirmM = useConfirmAddPayoutAccount()
  const resendM = useResendAddAccountCode()
  const { secondsLeft, restart } = useCountdown(RESEND_COOLDOWN_SECONDS)
  const [code, setCode] = useState('')

  function submit(value: string) {
    confirmM.mutate(
      { challengeId: challenge.challengeId, code: value },
      {
        onSuccess: onConfirmed,
        onError: () => setCode(''),
      },
    )
  }

  function resend() {
    resendM.mutate({ challengeId: challenge.challengeId }, { onSuccess: () => { restart(); setCode('') } })
  }

  const error = apiErrorMessage(confirmM.error) ?? apiErrorMessage(resendM.error)

  return (
    <Stack gap={5}>
      <Text tone="text-muted" size="body-sm">
        To protect your payouts, we emailed a 6-digit code to <strong>{challenge.email}</strong>. Enter it to add{' '}
        <strong>{challenge.accountName}</strong>.
      </Text>
      <OtpInput
        value={code}
        onChange={(next) => {
          setCode(next)
          if (next.length === 6) submit(next)
        }}
        disabled={confirmM.isPending}
        {...(error ? { error } : {})}
      />
      {error ? (
        <Text tone="text-danger" size="body-sm" role="alert">
          {error}
        </Text>
      ) : null}
      <ResendTimer secondsLeft={resendM.isPending ? RESEND_COOLDOWN_SECONDS : secondsLeft} onResend={resend} />
      <Row gap={3} align="center">
        <Spacer grow />
        <Button variant="ghost" onClick={onBack} disabled={confirmM.isPending}>
          Back
        </Button>
      </Row>
    </Stack>
  )
}

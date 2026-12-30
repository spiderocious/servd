import { useEffect, useState, type ReactNode } from 'react'
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormField,
  Input,
  Modal,
  OtpInput,
  ResendTimer,
  Row,
  Select,
  Stack,
  Text,
  useToast,
} from '@servd/ui'
import { Check, X } from '@icons'
import {
  useBanks,
  useConfirmAddPayoutAccount,
  useResendAddAccountCode,
  useResolveAccount,
  useStartAddPayoutAccount,
} from '../api/use-payout-settings'
import { ACCOUNT_DUPLICATE_CODE, apiErrorMessage, isApiErrorCode } from '../helpers/api-error-message'
import type { AddAccountChallenge } from '../types/payouts'
import { useCountdown } from '../utils/use-countdown'
import { useDebouncedValue } from '../utils/use-debounced-value'

const RESEND_SECONDS = 30
const WIDTH = 520

function Header({ title, subtitle, onClose }: Readonly<{ title: string; subtitle?: ReactNode; onClose: () => void }>) {
  return (
    <Row align="start" gap={3}>
      <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
        <Text as="h2" weight="semibold" style={{ fontSize: 22, lineHeight: '28px', letterSpacing: 'normal' }}>
          {title}
        </Text>
        {subtitle ? (
          <Text tone="text-muted" style={{ fontSize: 15, lineHeight: '22px', letterSpacing: 'normal' }}>
            {subtitle}
          </Text>
        ) : null}
      </Stack>
      <Button variant="ghost" size="sm" iconOnly aria-label="Close" onClick={onClose}>
        <X size={20} />
      </Button>
    </Row>
  )
}

/** Step 1 (Figma 6142:42413): bank, account number with live name check, default checkbox, the 24-hour
 * notice, "we'll send a code to …" and Cancel / Send code. Nothing is saved until the code is confirmed. */
function DetailsStep({
  onClose,
  onCodeSent,
  onDuplicate,
}: Readonly<{ onClose: () => void; onCodeSent: (c: AddAccountChallenge) => void; onDuplicate: (m: string) => void }>) {
  const banksQ = useBanks()
  const startM = useStartAddPayoutAccount()
  const banks = banksQ.data ?? []
  const [bankCode, setBankCode] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
  const [makeDefault, setMakeDefault] = useState(false)

  useEffect(() => {
    if (!bankCode && banks[0]) setBankCode(banks[0].code)
  }, [bankCode, banks])

  const debounced = useDebouncedValue(accountNumber, 500)
  const settled = debounced === accountNumber
  const resolveQ = useResolveAccount(bankCode, settled ? accountNumber : '')
  const resolving = accountNumber.length === 10 && (!settled || resolveQ.isFetching)
  const resolved = resolveQ.data?.resolved === true
  const unresolved =
    accountNumber.length === 10 && settled && !resolveQ.isFetching && !resolved && (resolveQ.isError || resolveQ.data?.resolved === false)
  const submitError = startM.error && !isApiErrorCode(startM.error, ACCOUNT_DUPLICATE_CODE) ? apiErrorMessage(startM.error) : undefined
  const fieldError = unresolved ? "Couldn't verify that account. Check the bank and number." : submitError

  function send() {
    startM.mutate(
      { bankCode, accountNumber, makeDefault },
      {
        onSuccess: onCodeSent,
        onError: (err) => {
          if (isApiErrorCode(err, ACCOUNT_DUPLICATE_CODE)) onDuplicate(apiErrorMessage(err) ?? 'That payout account has already been added.')
        },
      },
    )
  }

  return (
    <Stack gap={5}>
      <Header title="Add a payout account" subtitle="Only the owner can add payout accounts." onClose={onClose} />
      <FormField label="Bank" htmlFor="payout-bank">
        <Select id="payout-bank" value={bankCode} onChange={(e) => setBankCode(e.target.value)} disabled={banks.length === 0}>
          {banks.map((b) => (
            <option key={b.code} value={b.code}>
              {b.name}
            </option>
          ))}
        </Select>
      </FormField>
      <FormField
        label="Account number"
        htmlFor="payout-number"
        hint={resolving ? 'Checking account…' : '10-digit NUBAN'}
        error={fieldError}
      >
        <Input
          id="payout-number"
          inputMode="numeric"
          maxLength={10}
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
          placeholder="0123456789"
        />
      </FormField>
      {resolved ? (
        <Box bg="positive-bg" radius="input" px={4} py={3}>
          <Row gap={2} style={{ color: 'var(--color-positive)' }}>
            <Check size={16} />
            <Text size="sm" weight="medium" style={{ color: 'inherit' }}>{`Account name: ${resolveQ.data?.accountName ?? ''}`}</Text>
          </Row>
        </Box>
      ) : null}
      <Checkbox label="Make this the default payout account" checked={makeDefault} onChange={(e) => setMakeDefault(e.target.checked)} />
      <Box bg="warning-bg" radius="input" px={4} py={3}>
        <Text size="sm" style={{ color: 'var(--color-warning)' }}>
          The name on the account must match your business. For your safety, this account can receive payouts 24 hours after you add it.
        </Text>
      </Box>
      <Text size="sm" tone="text-muted">
        To finish, we’ll send a code to your email.
      </Text>
      <Divider />
      <Row gap={3}>
        <Button variant="secondary" size="lg" fullWidth onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" size="lg" fullWidth onClick={send} disabled={!resolved || resolving} loading={startM.isPending}>
          Send code
        </Button>
      </Row>
    </Stack>
  )
}

/** Step 2 (Figma 6145:45466): the 6-digit code boxes, "Verify email", resend timer and "Change it". */
function CodeStep({
  challenge,
  onBack,
  onClose,
  onConfirmed,
}: Readonly<{ challenge: AddAccountChallenge; onBack: () => void; onClose: () => void; onConfirmed: () => void }>) {
  const confirmM = useConfirmAddPayoutAccount()
  const resendM = useResendAddAccountCode()
  const { secondsLeft, restart } = useCountdown(RESEND_SECONDS)
  const [code, setCode] = useState('')
  const error = apiErrorMessage(confirmM.error) ?? apiErrorMessage(resendM.error)

  function verify(value: string) {
    confirmM.mutate({ challengeId: challenge.challengeId, code: value }, { onSuccess: onConfirmed, onError: () => setCode('') })
  }

  return (
    <Stack gap={5}>
      <Header
        title="Verify OTP"
        subtitle={
          <>
            We sent a 6-digit code to <strong>{challenge.email}</strong>. It expires in {Math.round(challenge.expiresIn / 60)} minutes.
          </>
        }
        onClose={onClose}
      />
      <OtpInput value={code} onChange={setCode} disabled={confirmM.isPending} {...(error ? { error } : {})} />
      {error ? (
        <Text tone="text-danger" size="body-sm" role="alert">
          {error}
        </Text>
      ) : null}
      <Button variant="primary" size="lg" fullWidth onClick={() => verify(code)} disabled={code.length !== 6} loading={confirmM.isPending}>
        Verify email
      </Button>
      <Stack gap={2} align="center">
        <ResendTimer
          secondsLeft={resendM.isPending ? RESEND_SECONDS : secondsLeft}
          onResend={() => resendM.mutate({ challengeId: challenge.challengeId }, { onSuccess: () => { restart(); setCode('') } })}
        />
        <Row gap={1}>
          <Text size="sm" tone="text-muted">
            Wrong email?
          </Text>
          <Button variant="ghost" size="sm" style={{ color: 'var(--color-brand)' }} onClick={onBack}>
            Change it
          </Button>
        </Row>
      </Stack>
    </Stack>
  )
}

/** The two-step add-account dialog (details → emailed code). Closing discards any pending step. */
export function AddPayoutAccountModal({ open, onClose }: Readonly<{ open: boolean; onClose: () => void }>) {
  const { toast } = useToast()
  const [challenge, setChallenge] = useState<AddAccountChallenge | null>(null)
  const close = () => {
    setChallenge(null)
    onClose()
  }
  return (
    <Modal open={open} onClose={close} bare width={WIDTH}>
      <Box style={{ padding: 4 }}>
        {challenge ? (
          <CodeStep
            challenge={challenge}
            onBack={() => setChallenge(null)}
            onClose={close}
            onConfirmed={() => {
              toast('Payout account added. It can receive payouts in 24 hours.', 'success')
              close()
            }}
          />
        ) : (
          <DetailsStep onClose={close} onCodeSent={setChallenge} onDuplicate={(m) => toast(m, 'error')} />
        )}
      </Box>
    </Modal>
  )
}


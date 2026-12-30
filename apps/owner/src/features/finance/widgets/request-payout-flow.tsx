import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatMoneyWhole, ROUTES } from '@servd/core'
import {
  AccountChoice,
  AmountField,
  BankMark,
  Box,
  Button,
  Center,
  FormField,
  Input,
  Modal,
  OtpInput,
  ProgressTimeline,
  Row,
  Spacer,
  Stack,
  SummaryList,
  Text,
} from '@servd/ui'
import { Check } from '@icons'
import { useAuth } from '@servd/api'
import { openContactSupport } from '../../../app/contact-support'
import { verifyPayoutPin } from '../../../app/pin/use-pin-gate'
import { useRequestPayout } from '../api/use-payouts'
import { apiErrorMessage } from '../utils/api-error-message'
import { accountLabel, dateTimeLabel } from '../helpers/format'
import type { Payout, PayoutAccount, PayoutBalance } from '../types/payout'

type Step = 'details' | 'confirm' | 'sent'

export interface RequestPayoutFlowProps {
  open: boolean
  onClose: () => void
  accounts: ReadonlyArray<PayoutAccount>
  balance: PayoutBalance | null
  /** The business's minimum payout in minor units (0 = none). Applies to every payout. */
  minAmountMinor: number
  bankName: (code: string) => string | undefined
}

/**
 * The three-step "Request payout" flow of Finance › Payouts (Figma 6145:46962 → 47227 → 47475):
 *  1. **Request a payout** — amount (with "Withdraw all"), a "Send to" account list, an optional note and the
 *     before/after balance.
 *  2. **Confirm payout** — a summary and the 4-digit payout PIN. The PIN is exchanged for a one-time reference
 *     (never kept) and sent with the request.
 *  3. **Payout on its way** — a short timeline, with View payout / Done.
 * An owner's own request is approved in the same call, so the payout goes straight to "Processing".
 */
export function RequestPayoutFlow({ open, onClose, accounts, balance, minAmountMinor, bankName }: Readonly<RequestPayoutFlowProps>) {
  const navigate = useNavigate()
  const { user } = useAuth()
  const requestM = useRequestPayout()
  const [step, setStep] = useState<Step>('details')
  const [amount, setAmount] = useState('')
  const [accountId, setAccountId] = useState('')
  const [note, setNote] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState<string | undefined>()
  const [busy, setBusy] = useState(false)
  const [created, setCreated] = useState<Payout | null>(null)

  // `now` is fixed per render pass of the open dialog (a cooldown ending mid-dialog isn't worth re-rendering for).
  const [now, setNow] = useState(() => Date.now())
  const usable = useMemo(
    () => accounts.filter((a) => a.verified && (!a.readyAt || new Date(a.readyAt).getTime() <= now)),
    [accounts, now],
  )

  // Reset ONLY when the dialog opens (not when the accounts list refetches underneath it).
  useEffect(() => {
    if (!open) return
    setNow(Date.now())
    setStep('details')
    setAmount('')
    setNote('')
    setPin('')
    setError(undefined)
    setBusy(false)
    setCreated(null)
    setAccountId('')
  }, [open])

  // Default the account choice once the accounts are known (and again if the chosen one disappears).
  useEffect(() => {
    if (!open || usable.some((a) => a.id === accountId)) return
    setAccountId((usable.find((a) => a.isDefault) ?? usable[0])?.id ?? '')
  }, [open, usable, accountId])

  const availableMinor = balance ? Number(balance.available.amount) : 0
  const amountMinor = Math.round(Number(amount || '0') * 100)
  const account = accounts.find((a) => a.id === accountId) ?? null
  const money = (minor: number) => (balance ? { ...balance.available, amount: minor } : null)
  const fmt = (minor: number) => {
    const m = money(minor)
    return m ? formatMoneyWhole(m) : '—'
  }

  const amountError =
    amountMinor <= 0
      ? undefined
      : amountMinor > availableMinor
        ? `You can send up to ${fmt(availableMinor)}.`
        : minAmountMinor > 0 && amountMinor < minAmountMinor
          ? `The minimum payout is ${fmt(minAmountMinor)}.`
          : undefined
  const canContinue = amountMinor > 0 && !amountError && account !== null

  async function send() {
    if (pin.length !== 4 || !account || busy) return
    setBusy(true)
    setError(undefined)
    try {
      const pinRef = await verifyPayoutPin(pin, 'payout.request')
      const p = await requestM.mutateAsync({ accountId: account.id, amountMinor, ...(note.trim() ? { note: note.trim() } : {}), pinRef })
      setCreated(p)
      setStep('sent')
    } catch (e) {
      setError(apiErrorMessage(e) ?? 'Could not send the payout.')
      setPin('')
    } finally {
      setBusy(false)
    }
  }

  const where = account ? accountLabel(bankName(account.bankCode), account.accountNumber) : ''

  if (step === 'sent' && created) {
    return (
      <Modal open={open} onClose={onClose} bare width={400}>
        <Stack gap={5}>
          <Stack gap={3} align="center">
            <Center>
              <Box radius="pill" bg="positive-bg" p={4} style={{ color: 'var(--color-positive)' }}>
                <Check size={24} />
              </Box>
            </Center>
            <Text as="h2" size="xl" weight="medium" align="center">
              Payout on its way
            </Text>
            <Text size="body-sm" tone="text-muted" align="center">
              {`${formatMoneyWhole(created.amount)} to ${where} · Reference ${created.reference}`}
            </Text>
          </Stack>
          <ProgressTimeline
            steps={[
              { title: `Requested by ${user?.name ?? 'you'}`, detail: dateTimeLabel(created.createdAt), state: 'done' },
              { title: 'Processing with your bank', detail: `Started ${dateTimeLabel(created.createdAt)}`, state: 'active' },
              { title: 'Paid into your account', detail: 'We’ll email you when it lands', state: 'pending' },
            ]}
          />
          <Row gap={3}>
            <Button
              variant="secondary"
              size="lg"
              fullWidth
              onClick={() => {
                onClose()
                navigate(ROUTES.OWNER.PAYOUT_DETAIL.absPath.replace(':payoutId', created.id))
              }}
            >
              View payout
            </Button>
            <Button variant="primary" size="lg" fullWidth onClick={onClose}>
              Done
            </Button>
          </Row>
        </Stack>
      </Modal>
    )
  }

  if (step === 'confirm') {
    return (
      <Modal open={open} onClose={busy ? undefined : onClose} title="Confirm payout" width={420}>
        <Stack gap={5}>
          <Stack gap={1} align="center">
            <Text size="body-sm" tone="text-muted">
              You’re sending
            </Text>
            <Text size="display" weight="medium">
              {fmt(amountMinor)}
            </Text>
          </Stack>
          <SummaryList
            rows={[
              { label: 'To', value: where },
              { label: 'Account name', value: account?.accountName ?? '—' },
              ...(note.trim() ? [{ label: 'Note', value: note.trim() }] : []),
              { label: 'Arrives', value: 'Usually within a few minutes' },
            ]}
          />
          <Stack gap={3} align="center">
            <Text size="body-sm" weight="medium">
              Enter your 4-digit payout PIN
            </Text>
            <Box style={{ width: 232 }}>
              <OtpInput length={4} mask value={pin} disabled={busy} {...(error ? { error } : {})} onChange={(v) => { setPin(v); setError(undefined) }} />
            </Box>
            {error ? (
              <Text size="body-sm" tone="text-danger" role="alert" align="center">
                {error}
              </Text>
            ) : null}
            <button type="button" onClick={() => openContactSupport('Forgot my payout PIN')}>
              <Text size="body-sm" tone="text-link">
                Forgot your PIN?
              </Text>
            </button>
          </Stack>
          <Row gap={3}>
            <Button variant="secondary" size="lg" fullWidth onClick={() => { setStep('details'); setPin(''); setError(undefined) }} disabled={busy}>
              Back
            </Button>
            <Button variant="primary" size="lg" fullWidth loading={busy} disabled={pin.length !== 4} onClick={() => void send()}>
              {`Send ${fmt(amountMinor)}`}
            </Button>
          </Row>
        </Stack>
      </Modal>
    )
  }

  return (
    <Modal open={open} onClose={onClose} title="Request a payout" width={460}>
      <Stack gap={5}>
        <Text size="body-sm" tone="text-muted">
          Money goes to one of your payout accounts. Most payouts arrive within a few minutes.
        </Text>
        <FormField
          label="Amount"
          htmlFor="payout-amount"
          {...(amountError ? { error: amountError } : { hint: `${minAmountMinor > 0 ? `Minimum ${fmt(minAmountMinor)}. ` : ''}You can send up to ${fmt(availableMinor)}.` })}
          labelAction={
            <button type="button" onClick={() => setAmount(String(availableMinor / 100))}>
              <Text size="body-sm" weight="medium" tone="text-link">
                Withdraw all
              </Text>
            </button>
          }
        >
          <AmountField id="payout-amount" symbol="₦" value={amount} onChange={setAmount} invalid={Boolean(amountError)} autoFocus />
        </FormField>

        <Stack gap={2}>
          <Text size="body-sm" weight="medium">
            Send to
          </Text>
          <Stack gap={2}>
            {accounts.map((a) => {
              const ready = !a.readyAt || new Date(a.readyAt).getTime() <= now
              const bank = bankName(a.bankCode)
              return (
                <AccountChoice
                  key={a.id}
                  name="payout-account"
                  title={accountLabel(bank, a.accountNumber)}
                  subtitle={
                    ready
                      ? `${a.accountName}${a.isDefault ? ' · Default' : ''}`
                      : `Can receive payouts from ${dateTimeLabel(a.readyAt ?? '').replace(' · ', ', ')}`
                  }
                  mark={<BankMark name={bank ?? a.accountName} size={32} />}
                  selected={a.id === accountId}
                  disabled={!ready || !a.verified}
                  onSelect={() => setAccountId(a.id)}
                />
              )
            })}
          </Stack>
        </Stack>

        <FormField label="Note (optional)" htmlFor="payout-note">
          <Input id="payout-note" value={note} maxLength={140} placeholder="Weekly payout" onChange={(e) => setNote(e.target.value)} />
        </FormField>

        <SummaryList
          rows={[
            { label: 'Available now', value: fmt(availableMinor) },
            { label: 'Left after this payout', value: fmt(Math.max(0, availableMinor - amountMinor)) },
          ]}
        />

        <Row gap={3} align="center">
          <Button variant="secondary" size="lg" fullWidth onClick={onClose}>
            Cancel
          </Button>
          <Spacer />
          <Button variant="primary" size="lg" fullWidth disabled={!canContinue} onClick={() => setStep('confirm')}>
            Continue
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}

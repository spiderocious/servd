import { useEffect, useState } from 'react'
import { formatMoney } from '@servd/core'
import {
  Box,
  Button,
  Drawer,
  FormField,
  Input,
  Modal,
  Row,
  Select,
  Spacer,
  Stack,
  Text,
  useToast,
} from '@servd/ui'
import { PayoutStatusBadge } from './payout-status'
import { useApprovePayout, usePayoutPinStatus, useRejectPayout, useRequestPayout } from '../api/use-payouts'
import { apiErrorMessage } from '../utils/api-error-message'
import type { Payout, PayoutAccount, PayoutBalance } from '../types/payout'

const dateLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })

/** Request a payout: choose a verified account and an amount, capped at the available balance. */
export function RequestPayoutModal({
  open,
  onClose,
  accounts,
  balance,
}: Readonly<{
  open: boolean
  onClose: () => void
  accounts: PayoutAccount[]
  balance: PayoutBalance | null
}>) {
  const { toast } = useToast()
  const requestM = useRequestPayout()
  const [accountId, setAccountId] = useState('')
  const [amount, setAmount] = useState('')
  const [pin, setPin] = useState('')
  const hasPin = usePayoutPinStatus().data?.isSet === true

  useEffect(() => {
    if (open) {
      setAccountId(accounts.find((a) => a.isDefault)?.id ?? accounts[0]?.id ?? '')
      setAmount('')
      setPin('')
    }
  }, [open, accounts])

  async function handleSubmit() {
    const amountMinor = Math.round(Number(amount) * 100)
    if (!accountId || !amountMinor || amountMinor <= 0) {
      toast('Choose an account and enter an amount.', 'error')
      return
    }
    try {
      await requestM.mutateAsync({ accountId, amountMinor, ...(hasPin ? { pin } : {}) })
      toast('Payout requested — it needs your approval next.', 'success')
      onClose()
    } catch (e) {
      toast(apiErrorMessage(e) ?? 'Could not request the payout.', 'error')
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Request a payout">
      <Stack gap={4}>
        <FormField label="Payout account" htmlFor="payout-account">
          <Select id="payout-account" value={accountId} onChange={(e) => setAccountId(e.target.value)}>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.accountName} · {a.accountNumber}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          label="Amount (₦)"
          htmlFor="payout-amount"
          hint={balance ? `Available: ${formatMoney(balance.available)}` : undefined}
        >
          <Input
            id="payout-amount"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ''))}
            placeholder="0.00"
          />
        </FormField>

        {hasPin ? (
          <FormField label="Payout PIN" htmlFor="payout-pin" hint="The 4-digit PIN you set in Settings › Payouts.">
            <Input id="payout-pin" type="password" inputMode="numeric" autoComplete="off" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))} />
          </FormField>
        ) : null}

        <Row gap={3} align="center">
          <Spacer grow />
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} loading={requestM.isPending} disabled={hasPin && pin.length !== 4}>
            Request payout
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}

function Line({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <Row gap={4} align="start">
      <Text size="sm" tone="text-muted">
        {label}
      </Text>
      <Spacer grow />
      <Text size="sm">{value}</Text>
    </Row>
  )
}

/** The payout detail drawer: amount + detail lines, with Approve / Reject for a requested payout. */
export function PayoutDrawer({
  payout,
  onClose,
}: Readonly<{ payout: Payout | null; onClose: () => void }>) {
  const { toast } = useToast()
  const approveM = useApprovePayout()
  const rejectM = useRejectPayout()
  const busy = approveM.isPending || rejectM.isPending
  const [pin, setPin] = useState('')
  const hasPin = usePayoutPinStatus().data?.isSet === true

  async function approve() {
    if (!payout) return
    try {
      await approveM.mutateAsync({ id: payout.id, ...(hasPin ? { pin } : {}) })
      toast('Payout approved and queued for transfer', 'success')
      setPin('')
      onClose()
    } catch (e) {
      toast(apiErrorMessage(e) ?? 'Could not approve the payout.', 'error')
    }
  }
  async function reject() {
    if (!payout) return
    try {
      await rejectM.mutateAsync(payout.id)
      toast('Payout rejected', 'info')
      onClose()
    } catch {
      toast('Could not reject the payout.', 'error')
    }
  }

  return (
    <Drawer open={!!payout} onClose={onClose} title="Payout">
      {payout ? (
        <Stack gap={5}>
          <Row gap={2} align="center">
            <PayoutStatusBadge status={payout.status} />
          </Row>

          <Stack gap={1}>
            <Text size="sm" tone="text-muted">
              Amount
            </Text>
            <Text size="2xl" weight="medium">
              {formatMoney(payout.amount)}
            </Text>
          </Stack>

          <Box radius="card" p={4} bg="page">
            <Stack gap={2}>
              <Line label="Requested" value={dateLabel(payout.createdAt)} />
              <Line label="Completed" value={payout.completedAt ? dateLabel(payout.completedAt) : '—'} />
              <Line label="Provider reference" value={payout.providerRef ?? '—'} />
              {payout.failureReason ? <Line label="Failure reason" value={payout.failureReason} /> : null}
            </Stack>
          </Box>

          {payout.status === 'requested' && hasPin ? (
            <FormField label="Payout PIN" htmlFor="approve-pin" hint="Needed to approve a payout.">
              <Input id="approve-pin" type="password" inputMode="numeric" autoComplete="off" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))} />
            </FormField>
          ) : null}

          {payout.status === 'requested' ? (
            <Row gap={3} align="center">
              <Button variant="danger" onClick={reject} loading={rejectM.isPending} disabled={busy}>
                Reject
              </Button>
              <Spacer grow />
              <Button variant="primary" onClick={approve} loading={approveM.isPending} disabled={busy || (hasPin && pin.length !== 4)}>
                Approve
              </Button>
            </Row>
          ) : null}
        </Stack>
      ) : null}
    </Drawer>
  )
}

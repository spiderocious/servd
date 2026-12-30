import { formatMoneyWhole } from '@servd/core'
import {
  Box,
  Button,
  Drawer,
  Row,
  Spacer,
  Stack,
  Text,
  useToast,
} from '@servd/ui'
import { PayoutStatusBadge } from './payout-status'
import { PinCancelledError, usePinGate } from '../../../app/pin/use-pin-gate'
import { useApprovePayout, useRejectPayout } from '../api/use-payouts'
import { dateTimeLabel } from '../helpers/format'
import { apiErrorMessage } from '../utils/api-error-message'
import type { Payout } from '../types/payout'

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
  toAccount,
  onClose,
}: Readonly<{ payout: Payout | null; toAccount: string; onClose: () => void }>) {
  const { toast } = useToast()
  const approveM = useApprovePayout()
  const rejectM = useRejectPayout()
  const busy = approveM.isPending || rejectM.isPending
  const gate = usePinGate()

  async function approve() {
    if (!payout) return
    try {
      await gate.run('payout.approve', (pinRef) => approveM.mutateAsync({ id: payout.id, ...(pinRef ? { pinRef } : {}) }), { title: 'Confirm payout approval' })
      toast('Payout approved and queued for transfer', 'success')
      onClose()
    } catch (e) {
      if (e instanceof PinCancelledError) return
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
              {formatMoneyWhole(payout.amount)}
            </Text>
          </Stack>

          <Box radius="card" p={4} bg="page">
            <Stack gap={2}>
              <Line label="Reference" value={payout.reference} />
              <Line label="To account" value={toAccount} />
              <Line label="Requested by" value={payout.requestedBy?.name ?? 'Automatic'} />
              <Line label="Requested" value={dateTimeLabel(payout.createdAt)} />
              {payout.note ? <Line label="Note" value={payout.note} /> : null}
              <Line label="Completed" value={payout.completedAt ? dateTimeLabel(payout.completedAt) : '—'} />
              <Line label="Provider reference" value={payout.providerRef ?? '—'} />
              {payout.failureReason ? <Line label="Failure reason" value={payout.failureReason} /> : null}
            </Stack>
          </Box>

          {payout.status === 'requested' ? (
            <Row gap={3} align="center">
              <Button variant="danger" onClick={reject} loading={rejectM.isPending} disabled={busy}>
                Reject
              </Button>
              <Spacer grow />
              <Button variant="primary" onClick={approve} loading={approveM.isPending} disabled={busy}>
                Approve
              </Button>
            </Row>
          ) : null}
        </Stack>
      ) : null}
      {gate.element}
    </Drawer>
  )
}

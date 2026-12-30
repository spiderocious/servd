import { useState } from 'react'
import {
  Badge,
  Banner,
  Button,
  ConfirmDialog,
  Divider,
  FormField,
  Grid,
  Input,
  Modal,
  Row,
  Spacer,
  Stack,
  Text,
  Textarea,
} from '@servd/ui'
import { Banknote, RefreshCw } from '@icons'
import { Surface, IconTile } from '../../widgets/surface'
import { useIssueRefund, useRetryPayout } from './api/use-money'
import { WalletsSection } from './widgets/wallets-section'

/**
 * Admin · Money ops.
 *
 * @figma-screen Admin · Money ops (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/money
 *
 * The narrow money-movement console: issue a refund and retry a stuck payout. There is no admin
 * payments LIST endpoint in the backend surface, so these are by-reference actions (business +
 * payment/payout id). Each is a real money movement → a ConfirmDialog states the amount + business and
 * that it may be irreversible, and we NEVER auto-confirm. Gated on `admin:money` at the route level.
 */
export function MoneyScreen() {
  return (
    <Stack gap={6}>
      <Row>
        <Text as="h1" size="display" weight="medium">
          Money operations
        </Text>
      </Row>

      <Banner
        type="info"
        message="These actions move real money. Double-check the business and reference before confirming — a refund may be irreversible."
      />

      <Grid cols={{ base: 1, lg: 2 }} gap={6}>
        <RefundCard />
        <PayoutRetryCard />
      </Grid>

      <Divider />

      {/* Sprint 015: Servd's own wallets + the wallet directory / top-up / freeze. */}
      <WalletsSection />
    </Stack>
  )
}

/* ── Refund ── */

function RefundCard() {
  const refund = useIssueRefund()
  const [open, setOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [businessId, setBusinessId] = useState('')
  const [paymentId, setPaymentId] = useState('')
  const [naira, setNaira] = useState('')
  const [reason, setReason] = useState('')

  const amountMinor = naira.trim() === '' ? 0 : Math.round(Number(naira) * 100)
  const valid = businessId.trim() !== '' && paymentId.trim() !== '' && !Number.isNaN(amountMinor)

  function reset() {
    setBusinessId('')
    setPaymentId('')
    setNaira('')
    setReason('')
  }

  function doRefund() {
    refund.mutate(
      {
        businessId: businessId.trim(),
        paymentId: paymentId.trim(),
        amountMinor,
        currency: 'NGN',
        reason: reason.trim(),
      },
      {
        onSuccess: () => {
          setConfirmOpen(false)
          setOpen(false)
          reset()
        },
      },
    )
  }

  return (
    <>
      <ActionCard
        icon={<Banknote size={20} />}
        title="Issue a refund"
        description="Refund a captured payment, in full or in part, back to the guest."
        cta="New refund"
        onClick={() => setOpen(true)}
      />

      <Modal open={open} title="Issue a refund" onClose={() => setOpen(false)}>
        <Stack gap={5}>
          <FormField label="Business ID" htmlFor="refund-biz" required>
            <Input id="refund-biz" placeholder="biz_…" value={businessId} onChange={(e) => setBusinessId(e.target.value)} />
          </FormField>
          <FormField label="Payment ID" htmlFor="refund-pay" required>
            <Input id="refund-pay" placeholder="pay_…" value={paymentId} onChange={(e) => setPaymentId(e.target.value)} />
          </FormField>
          <FormField label="Amount (₦)" htmlFor="refund-amt" hint="Leave blank for a full refund.">
            <Input
              id="refund-amt"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={naira}
              onChange={(e) => setNaira(e.target.value)}
            />
          </FormField>
          <FormField label="Reason" htmlFor="refund-reason">
            <Textarea id="refund-reason" rows={2} placeholder="Why is this being refunded?" value={reason} onChange={(e) => setReason(e.target.value)} />
          </FormField>
          <Row gap={3} justify="end">
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={!valid} onClick={() => setConfirmOpen(true)}>
              Review refund
            </Button>
          </Row>
        </Stack>
      </Modal>

      <ConfirmDialog
        open={confirmOpen}
        title="Confirm refund"
        description={`Refund ${amountMinor === 0 ? 'the FULL amount' : `₦${(amountMinor / 100).toLocaleString('en-NG')}`} on payment ${paymentId.trim()} for business ${businessId.trim()}. This moves real money and may be irreversible.`}
        confirmLabel="Issue refund"
        cancelLabel="Back"
        danger
        loading={refund.isPending}
        onConfirm={doRefund}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  )
}

/* ── Payout retry ── */

function PayoutRetryCard() {
  const retry = useRetryPayout()
  const [open, setOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [businessId, setBusinessId] = useState('')
  const [payoutId, setPayoutId] = useState('')

  const valid = businessId.trim() !== '' && payoutId.trim() !== ''

  function doRetry() {
    retry.mutate(
      { businessId: businessId.trim(), payoutId: payoutId.trim() },
      {
        onSuccess: () => {
          setConfirmOpen(false)
          setOpen(false)
          setBusinessId('')
          setPayoutId('')
        },
      },
    )
  }

  return (
    <>
      <ActionCard
        icon={<RefreshCw size={20} />}
        title="Retry a payout"
        description="Re-queue a payout that failed or got stuck at the provider."
        cta="Retry payout"
        onClick={() => setOpen(true)}
      />

      <Modal open={open} title="Retry a payout" onClose={() => setOpen(false)}>
        <Stack gap={5}>
          <FormField label="Business ID" htmlFor="payout-biz" required>
            <Input id="payout-biz" placeholder="biz_…" value={businessId} onChange={(e) => setBusinessId(e.target.value)} />
          </FormField>
          <FormField label="Payout ID" htmlFor="payout-id" required>
            <Input id="payout-id" placeholder="po_…" value={payoutId} onChange={(e) => setPayoutId(e.target.value)} />
          </FormField>
          <Row gap={3} justify="end">
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={!valid} onClick={() => setConfirmOpen(true)}>
              Review retry
            </Button>
          </Row>
        </Stack>
      </Modal>

      <ConfirmDialog
        open={confirmOpen}
        title="Confirm payout retry"
        description={`Re-queue payout ${payoutId.trim()} for business ${businessId.trim()}. The provider will attempt the transfer again.`}
        confirmLabel="Retry payout"
        cancelLabel="Back"
        loading={retry.isPending}
        onConfirm={doRetry}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  )
}

/* ── shared action card (composition only) ── */

function ActionCard({
  icon,
  title,
  description,
  cta,
  onClick,
}: {
  icon: React.ReactNode
  title: string
  description: string
  cta: string
  onClick: () => void
}) {
  return (
    <Surface>
      <Stack gap={4}>
        <Row gap={3} align="center">
          <IconTile>{icon}</IconTile>
          <Text weight="semibold">{title}</Text>
          <Spacer grow />
          <Badge variant="warning" size="sm">
            Sensitive
          </Badge>
        </Row>
        <Divider />
        <Text size="body-sm" tone="text-muted">
          {description}
        </Text>
        <Row justify="end">
          <Button variant="secondary" onClick={onClick}>
            {cta}
          </Button>
        </Row>
      </Stack>
    </Surface>
  )
}

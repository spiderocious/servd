import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import {
  Banner,
  Button,
  ConfirmDialog,
  Divider,
  ErrorState,
  FormField,
  Grid,
  Modal,
  Row,
  Skeleton,
  Spacer,
  Stack,
  Text,
  Textarea,
} from '@servd/ui'
import { ArrowLeft } from '@icons'
import { Surface } from '../../widgets/surface'
import { useAdminAuth } from '../../app/admin-auth'
import { ADMIN_PERM } from '../../api/types'
import { useBusiness, useReactivateBusiness, useSuspendBusiness } from './api/use-businesses'
import { BusinessStatusBadge, SubscriptionBadge } from './widgets/status-badges'

/**
 * Admin · Business detail.
 *
 * @figma-screen Admin · Business detail (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/businesses/:id
 *
 * The full profile for one business: identity, plan + subscription, and the suspension state, with
 * the suspend (reason required) / reactivate money-adjacent actions behind ConfirmDialogs. Suspend +
 * reactivate are gated on `admin:money`-adjacent `admin:businesses`; the action buttons only show
 * when the operator holds the perm.
 */
export function BusinessDetailScreen() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { can } = useAdminAuth()
  const businessQ = useBusiness(id)
  const { data } = businessQ

  const suspend = useSuspendBusiness(id ?? '')
  const reactivate = useReactivateBusiness(id ?? '')

  const [suspendOpen, setSuspendOpen] = useState(false)
  const [reactivateOpen, setReactivateOpen] = useState(false)
  const [reason, setReason] = useState('')

  if (businessQ.isPending) {
    return (
      <Stack gap={4}>
        <BackLink onClick={() => navigate(ROUTES.ADMIN.BUSINESSES.absPath)} />
        <Skeleton height={32} width="40%" />
        <Grid cols={{ base: 1, md: 2 }} gap={4}>
          <Skeleton height={140} />
          <Skeleton height={140} />
        </Grid>
      </Stack>
    )
  }
  if (businessQ.isError || !data) {
    return (
      <Stack gap={4}>
        <BackLink onClick={() => navigate(ROUTES.ADMIN.BUSINESSES.absPath)} />
        <ErrorState
          title="Couldn't load this business"
          message="Try again in a moment."
          onRetry={() => businessQ.refetch()}
        />
      </Stack>
    )
  }

  const canManage = can(ADMIN_PERM.BUSINESSES)
  const isSuspended = data.status === 'suspended'

  function confirmSuspend() {
    if (!reason.trim()) return
    suspend.mutate(
      { reason: reason.trim() },
      {
        onSuccess: () => {
          setSuspendOpen(false)
          setReason('')
        },
      },
    )
  }

  function confirmReactivate() {
    reactivate.mutate(undefined, { onSuccess: () => setReactivateOpen(false) })
  }

  return (
    <Stack gap={6}>
      <BackLink onClick={() => navigate(ROUTES.ADMIN.BUSINESSES.absPath)} />

      <Row gap={4} align="center">
        <Stack gap={1}>
          <Text as="h1" size="display" weight="medium">
            {data.name}
          </Text>
          <Text tone="text-muted">/{data.slug}</Text>
        </Stack>
        <Spacer grow />
        <BusinessStatusBadge status={data.status} />
        {canManage ? (
          isSuspended ? (
            <Button variant="primary" onClick={() => setReactivateOpen(true)}>
              Reactivate
            </Button>
          ) : (
            <Button variant="danger" onClick={() => setSuspendOpen(true)}>
              Suspend
            </Button>
          )
        ) : null}
      </Row>

      {isSuspended && data.suspendedReason ? (
        <Banner
          type="warning"
          message={`Suspended${data.suspendedAt ? ` on ${formatDate(data.suspendedAt)}` : ''}: ${data.suspendedReason}`}
        />
      ) : null}

      <Panel title="Profile">
        <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={5}>
          <Field label="Type" value={data.type ? titleCase(data.type.replace(/_/g, ' ')) : '—'} />
          <Field label="Currency" value={data.currency} />
          <Field label="Timezone" value={data.timezone} />
          <Field label="Created" value={formatDate(data.createdAt)} />
        </Grid>
      </Panel>

      <Panel title="Plan & subscription">
        <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={5}>
          <Field label="Plan" value={data.planName ?? '—'} />
          <FieldNode label="Subscription">
            <SubscriptionBadge status={data.subscriptionStatus} />
          </FieldNode>
          <Field label="Billing cycle" value={data.subscriptionCycle ? titleCase(data.subscriptionCycle) : '—'} />
          {data.trialEndsAt ? <Field label="Trial ends" value={formatDate(data.trialEndsAt)} /> : null}
          {data.currentPeriodEnd ? (
            <Field label="Current period ends" value={formatDate(data.currentPeriodEnd)} />
          ) : null}
        </Grid>
      </Panel>

      {/* Suspend — money-adjacent, so a reason is required. A Modal (ConfirmDialog takes no body) with
          the reason field + an explicit danger confirm; never auto-confirm. */}
      <Modal
        open={suspendOpen}
        title={`Suspend ${data.name}?`}
        onClose={() => {
          setSuspendOpen(false)
          setReason('')
        }}
      >
        <Stack gap={5}>
          <Text tone="text-muted">
            Suspending stops the business from taking orders and processing payments until reactivated.
            State a reason — it&apos;s recorded in the audit log.
          </Text>
          <FormField label="Reason" htmlFor="suspend-reason" required>
            <Textarea
              id="suspend-reason"
              rows={3}
              placeholder="e.g. Chargeback ratio above threshold — under review."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </FormField>
          <Row gap={3} justify="end">
            <Button
              variant="secondary"
              onClick={() => {
                setSuspendOpen(false)
                setReason('')
              }}
            >
              Cancel
            </Button>
            <Button variant="danger" loading={suspend.isPending} disabled={!reason.trim()} onClick={confirmSuspend}>
              Suspend business
            </Button>
          </Row>
        </Stack>
      </Modal>

      <ConfirmDialog
        open={reactivateOpen}
        title={`Reactivate ${data.name}?`}
        description="The business will be able to take orders and process payments again immediately."
        confirmLabel="Reactivate"
        cancelLabel="Cancel"
        loading={reactivate.isPending}
        onConfirm={confirmReactivate}
        onCancel={() => setReactivateOpen(false)}
      />
    </Stack>
  )
}

/* ── small presentational helpers (composition only) ── */

function BackLink({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', alignSelf: 'flex-start' }}
    >
      <Row gap={2} align="center">
        <ArrowLeft size={16} />
        <Text size="body-sm" tone="text-muted">
          Back to businesses
        </Text>
      </Row>
    </button>
  )
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Surface>
      <Stack gap={4}>
        <Text weight="semibold">{title}</Text>
        <Divider />
        {children}
      </Stack>
    </Surface>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <FieldNode label={label}>
      <Text>{value}</Text>
    </FieldNode>
  )
}

function FieldNode({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Stack gap={1}>
      <Text size="body-sm" tone="text-muted">
        {label}
      </Text>
      {children}
    </Stack>
  )
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })
}
function titleCase(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES, formatMoneyWhole } from '@servd/core'
import {
  BillingCycleToggle,
  Box,
  Button,
  ConfirmDialog,
  ErrorState,
  Grid,
  Row,
  Spacer,
  Spinner,
  Stack,
  Text,
  useToast,
} from '@servd/ui'
import { ArrowLeft, Check, X } from '@icons'
import { useBilling, useChangePlan, usePlans } from './api/use-billing'
import type { BillingCycle } from './types/billing'
import { planIncluded, planTagline } from './helpers/plan-copy'
import { PlanChoiceCard } from './widgets/plan-choice-card'
import { SettingsPage } from './widgets/settings-chrome'

type ToggleCycle = 'monthly' | 'quarterly' | 'annually'
const toToggle = (c: BillingCycle): ToggleCycle => (c === 'annual' ? 'annually' : c)
const fromToggle = (c: ToggleCycle): BillingCycle => (c === 'annually' ? 'annual' : c)

const PERIOD: Record<BillingCycle, string> = { monthly: '/ month', quarterly: '/ quarter', annual: '/ year' }

/** "Compare plans" capacity rows (plan `limits` key → label). -1 renders as "Unlimited". */
const COMPARE_LIMITS: { key: string; label: string }[] = [
  { key: 'kitchens', label: 'Kitchens' },
  { key: 'staff', label: 'Staff accounts' },
  { key: 'custom_roles', label: 'Custom staff roles' },
  { key: 'items', label: 'Menu items' },
  { key: 'categories', label: 'Menu categories' },
]

/** "Compare plans" feature rows (plan `features` key → label). Keys are the real API's, not the mock's. */
const COMPARE_FEATURES: { key: string; label: string }[] = [
  { key: 'ai_snap', label: 'AI Snap menu' },
  { key: 'csv_export', label: 'CSV export' },
  { key: 'refund_approvals', label: 'Refund approvals' },
  { key: 'splits', label: 'Bill splitting' },
  { key: 'priority_support', label: 'Priority support' },
]

function limitCell(value: number | undefined): string {
  if (value === undefined || value === 0) return '—'
  return value === -1 ? 'Unlimited' : String(value)
}

export function PlanScreen() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const billingQ = useBilling()
  const plansQ = usePlans()
  const changePlan = useChangePlan()

  const [cycle, setCycle] = useState<BillingCycle>('annual')
  const [selected, setSelected] = useState<string | null>(null)
  const [confirm, setConfirm] = useState(false)

  const billing = billingQ.data
  useEffect(() => {
    if (!billing) return
    setCycle(billing.cycle)
    setSelected(billing.plan.code)
  }, [billing])

  const back = () => navigate(ROUTES.OWNER.SETTINGS_BILLING.absPath)

  if (billingQ.isError || plansQ.isError) {
    return (
      <SettingsPage>
        <ErrorState
          error={billingQ.error ?? plansQ.error}
          onRetry={() => {
            if (billingQ.isError) billingQ.refetch()
            if (plansQ.isError) plansQ.refetch()
          }}
          message="Couldn't load your billing details. Check your connection and try again."
        />
      </SettingsPage>
    )
  }

  if (billingQ.isLoading || !billing || plansQ.isLoading) {
    return (
      <SettingsPage>
        <Box py={8}>
          <Spinner size="lg" />
        </Box>
      </SettingsPage>
    )
  }

  const plans = plansQ.data ?? []
  const target = plans.find((p) => p.code === selected)
  const samePlanAndCycle = selected === billing.plan.code && cycle === billing.cycle
  const canConfirm = !!target && !samePlanAndCycle

  function commit() {
    if (!target) return
    changePlan.mutate(
      { planCode: target.code, cycle },
      {
        onSuccess: () => {
          toast(`Switched to the ${target.name} plan`, 'success')
          back()
        },
        onError: () => toast('Could not change the plan.', 'error'),
      },
    )
  }

  return (
    <SettingsPage>
      <Row gap={3} align="center">
        <Button variant="ghost" leftIcon={<ArrowLeft size={16} />} onClick={back}>
          Billing
        </Button>
      </Row>

      <Stack gap={8} style={{ maxWidth: 1000, marginInline: 'auto', width: '100%' }}>
        <Stack gap={2} align="center" style={{ textAlign: 'center' }}>
          <Text as="h1" size="2xl" weight="semibold">
            Choose the right plan for your restaurant
          </Text>
          <Text tone="text-muted" style={{ maxWidth: 480 }}>
            Compare plans and pick what fits. You only pay the difference for the rest of this year.
          </Text>
          <Box style={{ marginTop: 8 }}>
            <BillingCycleToggle value={toToggle(cycle)} onChange={(v) => setCycle(fromToggle(v))} />
          </Box>
        </Stack>

        {/* Three plan cards side by side on desktop; stacked full-width below 1024 (tablet + phone) so
           the ₦ prices and feature lists don't clip — 3-up at ~240px on a tablet is too tight (note-2 #9). */}
        <Grid cols={{ base: 1, lg: 3 }} gap={4}>
          {plans.map((p) => {
            const isCurrent = p.code === billing.plan.code
            return (
              <PlanChoiceCard
                key={p.id}
                name={`${p.name} plan`}
                price={formatMoneyWhole(p.prices[cycle])}
                period={PERIOD[cycle]}
                tagline={planTagline(p)}
                included={planIncluded(p)}
                addOns={[]}
                current={isCurrent}
                selected={selected === p.code}
                onSelect={() => setSelected(p.code)}
              />
            )
          })}
        </Grid>

        <Stack gap={5} align="center">
          <Text as="h2" size="xl" weight="semibold">
            Compare plans
          </Text>
          <Box
            border="border"
            radius="card"
            style={{ width: '100%', overflowX: 'auto' }}
          >
            <table style={{ width: '100%', minWidth: 320, borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--color-page)' }}>
                  <th style={{ textAlign: 'left', padding: '12px 20px' }} />
                  {plans.map((p) => (
                    <th key={p.id} style={{ padding: '12px 20px', textAlign: 'center' }}>
                      <Text size="sm" tone="text-muted" weight="medium">
                        {p.name}
                      </Text>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_LIMITS.map((row) => (
                  <tr key={row.key} style={{ borderTop: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '12px 20px' }}>
                      <Text size="sm">{row.label}</Text>
                    </td>
                    {plans.map((p) => (
                      <td key={p.id} style={{ padding: '12px 20px', textAlign: 'center' }}>
                        <Text size="sm">{limitCell(p.limits?.[row.key])}</Text>
                      </td>
                    ))}
                  </tr>
                ))}
                {COMPARE_FEATURES.map((row) => (
                  <tr key={row.key} style={{ borderTop: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '12px 20px' }}>
                      <Text size="sm">{row.label}</Text>
                    </td>
                    {plans.map((p) => (
                      <td key={p.id} style={{ padding: '12px 20px', textAlign: 'center' }}>
                        {p.features?.[row.key] ? (
                          <Check size={16} style={{ color: 'var(--color-positive)', display: 'inline' }} aria-label="Included" />
                        ) : (
                          <X size={16} style={{ color: 'var(--color-text-muted)', display: 'inline' }} aria-label="Not included" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>
        </Stack>
      </Stack>

      <Box py={4} style={{ borderTop: '1px solid var(--color-border)' }}>
        <Row gap={2} align="center">
          <Text size="sm" tone="text-muted" style={{ flex: 1 }}>
            {target ? `${target.name} · ${formatMoneyWhole(target.prices[cycle])} ${PERIOD[cycle]}` : 'Pick a plan to continue'}
          </Text>
          <Spacer grow />
          <Button variant="secondary" onClick={back} disabled={changePlan.isPending}>
            Cancel
          </Button>
          <Button variant="primary" disabled={!canConfirm} loading={changePlan.isPending} onClick={() => setConfirm(true)}>
            Confirm change
          </Button>
        </Row>
      </Box>

      <ConfirmDialog
        open={confirm}
        title={target ? `Switch to ${target.name}?` : 'Change plan'}
        description={
          target
            ? `You'll be billed ${formatMoneyWhole(target.prices[cycle])} ${PERIOD[cycle]} from your next cycle.`
            : ''
        }
        confirmLabel="Switch plan"
        loading={changePlan.isPending}
        onConfirm={() => {
          setConfirm(false)
          commit()
        }}
        onCancel={() => setConfirm(false)}
      />
    </SettingsPage>
  )
}

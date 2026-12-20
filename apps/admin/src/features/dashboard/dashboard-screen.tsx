import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Chart, ErrorState, Grid, Row, Stack, StatCard, Text } from '@servd/ui'
import { useOpsDashboard } from './api/use-dashboard'
import { DashboardSkeleton } from './widgets/dashboard-skeleton'

/**
 * Admin · Ops dashboard (home).
 *
 * @figma-screen Admin · Ops dashboard (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/dashboard
 *
 * The platform operator landing screen: headline KPI StatCards (businesses + subscriptions + payouts)
 * and two charts — a bar chart of the business status split and a donut of subscription health.
 * Establishes the admin visual language, reusing the owner dashboard's StatCard + Chart patterns.
 */
export function DashboardScreen() {
  const navigate = useNavigate()
  const dashboardQ = useOpsDashboard()
  const { data } = dashboardQ

  if (dashboardQ.isPending) {
    return <DashboardSkeleton />
  }

  if (dashboardQ.isError || !data) {
    return (
      <ErrorState
        title="Couldn't load the ops dashboard"
        message="Try again in a moment."
        onRetry={() => dashboardQ.refetch()}
      />
    )
  }

  const businessBars = [
    { label: 'Active', value: data.businessesActive },
    { label: 'Suspended', value: data.businessesSuspended },
  ]
  const subSegments = [
    { label: 'Active', value: data.subscriptionsActive, colorClassName: 'text-positive' },
    { label: 'Trialing', value: data.subscriptionsTrialing, colorClassName: 'text-brand' },
    { label: 'Past due', value: data.subscriptionsPastDue, colorClassName: 'text-negative' },
  ]
  const subsTotal =
    data.subscriptionsActive + data.subscriptionsTrialing + data.subscriptionsPastDue

  return (
    <Stack gap={8}>
      <Row align="center">
        <Text as="h1" size="display" weight="medium">
          Platform overview
        </Text>
      </Row>

      {/* Headline KPIs — formatMoneyWhole is for money tiles; these are counts, so plain strings. */}
      <Grid cols={{ base: 1, md: 2, lg: 4 }} gap={4}>
        <StatCard
          label="Total businesses"
          value={String(data.businessesTotal)}
          meta={`${data.businessesActive} active · ${data.businessesSuspended} suspended`}
        />
        <StatCard
          label="Active subscriptions"
          value={String(data.subscriptionsActive)}
          meta={`${data.subscriptionsTrialing} trialing`}
        />
        <StatCard
          label="Past-due subscriptions"
          value={String(data.subscriptionsPastDue)}
          deltaDirection={data.subscriptionsPastDue > 0 ? 'down' : 'neutral'}
          delta={data.subscriptionsPastDue > 0 ? 'Needs attention' : 'All current'}
        />
        <StatCard
          label="Payouts in flight"
          value={String(data.payoutsPending + data.payoutsProcessing)}
          meta={`${data.payoutsPending} pending · ${data.payoutsProcessing} processing`}
        />
      </Grid>

      <Grid cols={{ base: 1, lg: 2 }} gap={6}>
        <Stack gap={5}>
          <Text size="body-lg" tone="text-muted">
            Businesses by status
          </Text>
          <Chart
            type="bar"
            data={businessBars}
            highlightIndex={0}
            yAxis
            height={240}
            label="Businesses by status"
          />
        </Stack>
        <Stack gap={5}>
          <Text size="body-lg" tone="text-muted">
            Subscription health
          </Text>
          <Chart
            type="donut"
            data={subSegments}
            centerLabel={String(subsTotal)}
            centerSub="subscriptions"
            label="Subscription health"
          />
        </Stack>
      </Grid>

      <Row gap={4} align="center">
        <Text size="body-sm" tone="text-muted">
          {data.businessesSuspended > 0
            ? `${data.businessesSuspended} business${data.businessesSuspended === 1 ? '' : 'es'} currently suspended.`
            : 'No suspended businesses.'}
        </Text>
        <button
          type="button"
          onClick={() => navigate(ROUTES.ADMIN.BUSINESSES.absPath)}
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
        >
          <Text size="body-sm" tone="text-link">
            View businesses →
          </Text>
        </button>
      </Row>
    </Stack>
  )
}

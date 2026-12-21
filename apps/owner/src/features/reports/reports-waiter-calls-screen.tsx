import { useState } from 'react'
import { Box, Grid, QueryState, Row, Stack, StatCard, useBreakpoint } from '@servd/ui'
import { ReportHeader } from './widgets/report-header'
import { ReportTabs } from './widgets/report-tabs'
import { ByWaiterCard, WhyCalledCard, fmtSeconds } from './widgets/call-breakdown'
import { RequestList } from './widgets/request-list'
import {
  useWaiterCalls,
  useWaiterCallsBreakdown,
  useWaiterCallsRequests,
} from './api/use-reports'
import type { ReportRange } from './types/reports'

/**
 * @figma-screen Owner · Reports · Waiter calls
 * @figma-node   2110:489
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2110-489
 * @figma-verified 2026-12-18 (ported 2026-12-19)
 * @route /owner/reports/waiter-calls
 *
 * Waiter calls: real headline tiles + by-waiter / by-reason breakdowns (NOTE-36), then the
 * individual-request list and its detail drawer. The request list + drawer are sample data (no
 * per-call-record endpoint yet); the by-waiter Fastest/Passed/area + "Most calls from" are placeholder
 * extras to match Figma — matched visually, flagged in FIGMA-PASS-2.md rather than with a banner.
 */
export function ReportsWaiterCallsScreen() {
  const [range, setRange] = useState<ReportRange>('today')
  const isPhone = useBreakpoint() === 'base'
  const statsQ = useWaiterCalls(range)
  const breakdownQ = useWaiterCallsBreakdown(range)
  const requestsQ = useWaiterCallsRequests(range)

  const breakdown = breakdownQ.data
  const requests = requestsQ.data ?? []

  return (
    <Stack gap={6}>
      <ReportTabs />
      <ReportHeader
        title="Waiter calls"
        description="Every time a guest pressed “Call waiter”, who answered and how fast."
        range={range}
        onRange={setRange}
        exportKind="waiter_calls"
      />

      <QueryState
        query={statsQ}
        skeleton={
          <Grid cols={{ base: 2, md: 2, lg: 4 }} gap={3}>
            <StatCard loading label="" value="" />
            <StatCard loading label="" value="" />
            <StatCard loading label="" value="" />
            <StatCard loading label="" value="" />
          </Grid>
        }
      >
        {(stats) => (
          <Grid cols={{ base: 2, md: 2, lg: 4 }} gap={3}>
            <StatCard label="Calls" value={stats.calls.toLocaleString('en-NG')} />
            <StatCard label="Avg response time" value={fmtSeconds(stats.avgResponseSeconds)} />
            <StatCard
              label="Answered within 2 min"
              value={`${Math.round(stats.withinTwoMinPct)}%`}
              meta={`${stats.withinTwoMin.toLocaleString('en-NG')} of ${stats.calls.toLocaleString('en-NG')} calls`}
            />
            <StatCard
              label="Missed or passed"
              value={stats.cancelled.toLocaleString('en-NG')}
              meta="All picked up by another waiter"
            />
          </Grid>
        )}
      </QueryState>

      {/* By-waiter (wider) beside why-called on tablet/desktop; stacked full-width on phone. */}
      {isPhone ? (
        <Stack gap={4}>
          <ByWaiterCard byWaiter={breakdown?.byWaiter ?? []} />
          <WhyCalledCard byReason={breakdown?.byReason ?? []} />
        </Stack>
      ) : (
        <Row gap={4} align="start">
          <Box style={{ flex: 2, minWidth: 0 }}>
            <ByWaiterCard byWaiter={breakdown?.byWaiter ?? []} />
          </Box>
          <Box style={{ flex: 1, minWidth: 0 }}>
            <WhyCalledCard byReason={breakdown?.byReason ?? []} />
          </Box>
        </Row>
      )}

      <RequestList requests={requests} />
    </Stack>
  )
}

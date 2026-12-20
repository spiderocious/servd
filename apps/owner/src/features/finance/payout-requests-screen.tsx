import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { formatMoney, ROUTES } from '@servd/core'
import { Box, Button, DataTable, QueryState, Row, Spacer, Stack, StatCard, Text } from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { Plus } from '@icons'
import { FinanceTabs } from './widgets/finance-tabs'
import { PayoutStatusBadge } from './widgets/payout-status'
import { PayoutDrawer, RequestPayoutModal } from './widgets/payout-dialogs'
import { usePayoutAccounts, usePayoutBalance, usePayouts } from './api/use-payouts'
import type { Payout } from './types/payout'

const dateLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })

/**
 * @figma-screen Owner · Finance · Payout requests
 * @figma-status no-design (NET-NEW, sprint 004 Stage D — NOTE-16)
 * @figma-verified 2026-12-18 (ported 2026-12-19)
 * @route /owner/payouts/requests  (+ /owner/payouts/requests/:payoutId deep-links the drawer)
 *
 * Lists payout requests with the available balance, lets the owner request a new payout, and
 * approve/reject a pending one from the detail drawer. A row deep-links the drawer via :payoutId.
 */
export function PayoutRequestsScreen() {
  const navigate = useNavigate()
  const { payoutId } = useParams<{ payoutId?: string }>()
  const [requestOpen, setRequestOpen] = useState(false)

  const payoutsQ = usePayouts()
  const accountsQ = usePayoutAccounts()
  const balanceQ = usePayoutBalance()

  const payouts = payoutsQ.data ?? []
  const selected = payouts.find((p) => p.id === payoutId) ?? null

  const openRow = (id: string) =>
    navigate(ROUTES.OWNER.PAYOUT_DETAIL.absPath.replace(':payoutId', id))
  const closeDrawer = () => navigate(ROUTES.OWNER.PAYOUT_REQUESTS.absPath)

  const columns: DataTableColumn<Payout>[] = [
    { key: 'date', header: 'Requested', cell: (p) => dateLabel(p.createdAt), cardTitle: true },
    { key: 'amount', header: 'Amount', align: 'end', cell: (p) => formatMoney(p.amount) },
    { key: 'status', header: 'Status', cell: (p) => <PayoutStatusBadge status={p.status} /> },
  ]

  return (
    <Stack gap={6}>
      <FinanceTabs />

      <Row gap={4} align="start">
        <Stack gap={3}>
          <Text as="h1" size="display" weight="medium">
            Payout requests
          </Text>
          <Text tone="text-muted">
            Move your available balance to a verified bank account. Each payout needs your approval.
          </Text>
        </Stack>
        <Spacer grow />
        <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setRequestOpen(true)}>
          Request payout
        </Button>
      </Row>

      <QueryState
        query={payoutsQ}
        skeleton={
          <>
            <Box style={{ maxWidth: 320 }}>
              <StatCard loading label="" value="" />
            </Box>
            <DataTable columns={columns} rows={[]} rowKey={(p) => p.id} loading />
          </>
        }
      >
        {() => (
          <>
            <Box style={{ maxWidth: 320 }}>
              <StatCard
                label="Available balance"
                value={balanceQ.data ? formatMoney(balanceQ.data.available) : '—'}
                meta="Ready to pay out now"
              />
            </Box>

            <DataTable
              label="Payout requests"
              columns={columns}
              rows={payouts}
              rowKey={(p) => p.id}
              onRowClick={(p) => openRow(p.id)}
              emptyState={
                <Box py={8}>
                  <Text tone="text-muted" align="center">
                    No payouts yet. Request one to move your balance to your bank.
                  </Text>
                </Box>
              }
            />
          </>
        )}
      </QueryState>

      <RequestPayoutModal
        open={requestOpen}
        onClose={() => setRequestOpen(false)}
        accounts={accountsQ.data ?? []}
        balance={balanceQ.data ?? null}
      />
      <PayoutDrawer payout={selected} onClose={closeDrawer} />
    </Stack>
  )
}

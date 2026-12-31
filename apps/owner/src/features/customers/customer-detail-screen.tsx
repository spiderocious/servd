import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import {
  Box,
  Button,
  ChipButton,
  FilterTabs,
  Grid,
  MetricTile,
  QueryState,
  Row,
  Stack,
  Text,
  useToast,
} from '@servd/ui'
import { ArrowLeft } from '@icons'
import { useCustomer, useDeleteCustomer } from './api/use-customers'
import type { CustomerHeader } from './types/customers'
import { formatMoneyWhole } from '@servd/core'
import { formatWhen, formatWhenTime } from './helpers/format-when'
import { OrderHistoryTab } from './parts/order-history-tab'
import { UsualOrdersTab } from './parts/usual-orders-tab'
import { NotesTab } from './parts/notes-tab'
import { DetailsTab } from './parts/details-tab'
import { DeleteCustomerDialog } from './parts/delete-customer-dialog'

type TabId = 'orders' | 'usual' | 'notes' | 'details'

/**
 * Owner · Customer detail.
 *
 * @route /owner/customers/:phone
 *
 * Composition root: the customer header (name, status, actions), four stat tiles, and the 4-tab body
 * (Order history · Usually orders · Notes · Details). Sprint 019 F3 — Figma 6329:117959 / 118409 /
 * 118997 / 119439; mobile 6329:119852.
 */
export function CustomerDetailScreen() {
  const params = useParams<{ phone: string }>()
  const phone = decodeURIComponent(params.phone ?? '')
  const navigate = useNavigate()
  const { toast } = useToast()
  const query = useCustomer(phone)
  const del = useDeleteCustomer()
  const [tab, setTab] = useState<TabId>('orders')
  const [confirmOpen, setConfirmOpen] = useState(false)

  const copyNumber = () => {
    void navigator.clipboard?.writeText(phone)
    toast('Number copied', 'info')
  }

  const onDelete = () => {
    del.mutate(phone, {
      onSuccess: () => {
        toast('Customer removed', 'success')
        navigate(ROUTES.OWNER.CUSTOMERS.absPath)
      },
      onError: () => toast('Could not remove customer', 'error'),
    })
  }

  return (
    <Box
      style={{
        paddingInline: 'clamp(24px, 6vw, 96px)',
        paddingTop: 48,
        paddingBottom: 24,
      }}
    >
      <Stack gap={6}>
        {/* Back link — the owner app's standard pattern (ghost button + arrow, as in settings
            plan/invite screens). Row keeps it hugging its content at the top-left. */}
        <Row>
          <Button
            variant="ghost"
            leftIcon={<ArrowLeft size={16} />}
            onClick={() => navigate(ROUTES.OWNER.CUSTOMERS.absPath)}
          >
            Customers
          </Button>
        </Row>

        <QueryState
          query={query}
          skeleton={
            <Stack gap={6}>
              <Grid cols={{ base: 1, md: 2, lg: 4 }} gap={4}>
                <MetricTile loading label="" value="" />
                <MetricTile loading label="" value="" />
                <MetricTile loading label="" value="" />
                <MetricTile loading label="" value="" />
              </Grid>
            </Stack>
          }
        >
          {(c: CustomerHeader) => (
            <Stack gap={6}>
              {/* Title alone on its row (Figma "Page header"); the subline + action chips sit on the
                  next row, matching 6329:117964 / 6329:117966. */}
              <Text as="h1" size="display" weight="medium">
                {c.name || c.phone}
              </Text>

              <Row align="center" gap={3}>
                <Box style={{ minWidth: 0, flex: 1 }}>
                  <Text tone="text-muted">
                    {c.phone} · First visit {formatWhen(c.firstVisit)} ·{' '}
                    {c.status === 'returning' ? 'Returning guest' : 'New guest'}
                  </Text>
                </Box>
                <Row gap={2}>
                  <ChipButton onClick={copyNumber}>Copy number</ChipButton>
                  <ChipButton tone="danger" onClick={() => setConfirmOpen(true)}>
                    Delete customer
                  </ChipButton>
                </Row>
              </Row>

              <Grid cols={{ base: 1, md: 2, lg: 4 }} gap={4}>
                <MetricTile label="Visits" value={String(c.visits)} />
                <MetricTile label="Total spent" value={formatMoneyWhole(c.totalSpent)} />
                <MetricTile label="Average order" value={formatMoneyWhole(c.averageOrder)} />
                <MetricTile label="Last order" value={formatWhenTime(c.lastOrder)} />
              </Grid>

              {/* Row keeps the segmented track hugging its tabs (a Stack child would stretch it full-width). */}
              <Row>
                <FilterTabs<TabId>
                  label="Customer detail"
                  value={tab}
                  onChange={setTab}
                  tabs={[
                    { id: 'orders', label: 'Order history', count: c.visits },
                    { id: 'usual', label: 'Usually orders', count: c.usualCount },
                    { id: 'notes', label: 'Notes', count: c.notesCount },
                    { id: 'details', label: 'Details' },
                  ]}
                />
              </Row>

              {tab === 'orders' ? <OrderHistoryTab phone={phone} /> : null}
              {tab === 'usual' ? (
                <UsualOrdersTab phone={phone} averageOrder={c.averageOrder} />
              ) : null}
              {tab === 'notes' ? <NotesTab phone={phone} /> : null}
              {tab === 'details' ? (
                <DetailsTab customer={c} onDelete={() => setConfirmOpen(true)} />
              ) : null}
            </Stack>
          )}
        </QueryState>
      </Stack>

      <DeleteCustomerDialog
        open={confirmOpen}
        loading={del.isPending}
        onConfirm={onDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </Box>
  )
}

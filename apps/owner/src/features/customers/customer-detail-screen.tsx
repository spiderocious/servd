import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import {
  Box,
  Button,
  FilterTabs,
  Grid,
  QueryState,
  Row,
  Spacer,
  Stack,
  StatCard,
  Text,
  useToast,
} from '@servd/ui'
import { ArrowLeft, Copy } from '@icons'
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
        paddingInline: 'clamp(24px, 4vw, 64px)',
        paddingTop: 48,
        paddingBottom: 48,
      }}
    >
      <Stack gap={6}>
        <Button
          variant="ghost"
          leftIcon={<ArrowLeft size={16} />}
          onClick={() => navigate(ROUTES.OWNER.CUSTOMERS.absPath)}
        >
          Customers
        </Button>

        <QueryState
          query={query}
          skeleton={
            <Stack gap={6}>
              <Grid cols={4} gap={4}>
                <StatCard loading label="" value="" />
                <StatCard loading label="" value="" />
                <StatCard loading label="" value="" />
                <StatCard loading label="" value="" />
              </Grid>
            </Stack>
          }
        >
          {(c: CustomerHeader) => (
            <Stack gap={6}>
              <Row align="start">
                <Stack gap={2}>
                  <Text as="h1" size="display" weight="bold">
                    {c.name || c.phone}
                  </Text>
                  <Text tone="text-muted">
                    {c.phone} · First visit {formatWhen(c.firstVisit)} ·{' '}
                    {c.status === 'returning' ? 'Returning guest' : 'New guest'}
                  </Text>
                </Stack>
                <Spacer grow />
                <Row gap={2}>
                  <Button variant="secondary" leftIcon={<Copy size={16} />} onClick={copyNumber}>
                    Copy number
                  </Button>
                  <Button variant="danger" onClick={() => setConfirmOpen(true)}>
                    Delete customer
                  </Button>
                </Row>
              </Row>

              <Grid cols={4} gap={4}>
                <StatCard label="Visits" value={String(c.visits)} />
                <StatCard label="Total spent" value={formatMoneyWhole(c.totalSpent)} />
                <StatCard label="Average order" value={formatMoneyWhole(c.averageOrder)} />
                <StatCard label="Last order" value={formatWhenTime(c.lastOrder)} />
              </Grid>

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

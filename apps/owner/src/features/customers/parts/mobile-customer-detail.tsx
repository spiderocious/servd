import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatMoneyWhole } from '@servd/core'
import {
  Box,
  Button,
  CustomerProfile,
  FilterTabs,
  Input,
  Menu,
  QueryState,
  Row,
  Stack,
  Text,
} from '@servd/ui'
import type { CustomerProfileInfo } from '@servd/ui'
import {
  ArrowLeft,
  MoreVertical,
  Search,
  SlidersHorizontal,
  CreditCard,
  Landmark,
} from '@icons'
import type { CustomerHeader, OrderFilter } from '../types/customers'
import { emptyOrderFilter } from '../types/customers'
import { useCustomerOrders } from '../api/use-customers'
import { formatWhenTime } from '../helpers/format-when'
import { OrderFilterSheet } from './order-filter-sheet'

type MobileTab = 'orders' | 'usual' | 'overview'

interface MobileCustomerDetailProps {
  phone: string
  customer: CustomerHeader
  info: CustomerProfileInfo[]
  kitchenNote?: { quote: string; meta: string }
  staffNotes: { id: string; author: string; when: string; body: string }[]
  onAddNote: (body: string) => void
  addingNote: boolean
  notesLoading: boolean
  usualTab: React.ReactNode
  onCopyNumber: () => void
  onDelete: () => void
}

/** The mobile customer detail (Figma 6338:120700 / 6338:121549): single column, a ⋮ actions menu, a
 * 3-tab bar (Orders / Usually orders / Overview), 2 stat cards, search + filters, and order cards. */
export function MobileCustomerDetail({
  phone,
  customer: c,
  info,
  kitchenNote,
  staffNotes,
  onAddNote,
  addingNote,
  notesLoading,
  usualTab,
  onCopyNumber,
  onDelete,
}: Readonly<MobileCustomerDetailProps>) {
  const navigate = useNavigate()
  const [tab, setTab] = useState<MobileTab>('orders')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <Box style={{ paddingInline: 16, paddingTop: 20, paddingBottom: 24 }}>
      <Stack gap={5}>
        {/* Breadcrumb */}
        <button type="button" onClick={() => navigate(-1)} aria-label="Back to Customers">
          <Row gap={1} align="center">
            <ArrowLeft size={16} />
            <Text tone="text-muted" size="sm">
              Customers / {c.name || c.phone}
            </Text>
          </Row>
        </button>

        {/* Title row + ⋮ actions */}
        <Row align="center">
          <Box style={{ flex: 1, minWidth: 0 }}>
            <Text as="h1" size="heading" weight="medium" truncate>
              {c.name || c.phone}
            </Text>
          </Box>
          <Menu
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
            align="end"
            positioning="fixed"
            label="Customer actions"
            items={[
              { label: 'Copy number', onSelect: onCopyNumber },
              { label: `Call ${c.phone}`, onSelect: () => { window.location.href = `tel:${c.phone}` } },
              { label: 'Delete customer', onSelect: onDelete, destructive: true },
            ]}
          >
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              aria-label="Customer actions"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <MoreVertical size={18} />
            </Button>
          </Menu>
        </Row>

        {/* 3-tab bar */}
        <Row>
          <FilterTabs<MobileTab>
            label="Customer detail"
            value={tab}
            onChange={setTab}
            tabs={[
              { id: 'orders', label: 'Orders', count: c.visits },
              { id: 'usual', label: 'Usually orders' },
              { id: 'overview', label: 'Overview' },
            ]}
          />
        </Row>

        {tab === 'orders' ? (
          <OrdersMobile phone={phone} />
        ) : tab === 'usual' ? (
          usualTab
        ) : (
          <CustomerProfile
            headless
            name={c.name || c.phone}
            onDelete={onDelete}
            onCopyNumber={onCopyNumber}
            info={info}
            kitchenNote={kitchenNote}
            staffNotes={staffNotes}
            onAddNote={onAddNote}
            addingNote={addingNote}
            notesLoading={notesLoading}
          />
        )}
      </Stack>
    </Box>
  )
}

/** Mobile order list: search + filters, then a card per order (title + labelled rows incl. Total). */
function OrdersMobile({ phone }: Readonly<{ phone: string }>) {
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState<OrderFilter>(emptyOrderFilter)
  const [sheetOpen, setSheetOpen] = useState(false)
  const query = useCustomerOrders(phone, page, filter)

  const applyFilter = (next: OrderFilter) => {
    setFilter(next)
    setPage(1)
    setSheetOpen(false)
  }

  return (
    <Stack gap={4}>
      <Row gap={2} align="center">
        <Box style={{ flex: 1, minWidth: 0 }}>
          <Input
            value={filter.search}
            onChange={(e) => {
              setFilter({ ...filter, search: e.target.value })
              setPage(1)
            }}
            placeholder="Search orders"
            leftElement={<Search size={16} />}
            aria-label="Search orders"
          />
        </Box>
        <Button variant="secondary" leftIcon={<SlidersHorizontal size={16} />} onClick={() => setSheetOpen(true)}>
          Filters
        </Button>
      </Row>

      <QueryState query={query} skeleton={<Text tone="text-muted">Loading orders…</Text>}>
        {(data) => {
          const shownSoFar = (page - 1) * data.pageSize + data.orders.length
          const hasMore = shownSoFar < data.total
          return (
            <Stack gap={4}>
              {data.orders.map((o) => (
                <Stack key={o.id} gap={2}>
                  <Text weight="semibold">{`# ${o.ref}`}</Text>
                  <Stack gap={1}>
                    <OrderField label="Table" value={o.tableLabel || 'Takeaway'} />
                    <OrderField
                      label="Payment method"
                      value={
                        <Row gap={1} align="center">
                          {o.paymentState.toLowerCase().includes('bank') ? (
                            <Landmark size={14} />
                          ) : (
                            <CreditCard size={14} />
                          )}
                          <Text>{o.paymentState.toLowerCase().includes('bank') ? 'Bank transfer' : 'Card'}</Text>
                        </Row>
                      }
                    />
                    <OrderField label="Items" value={String(o.items)} />
                    <OrderField label="Date" value={formatWhenTime(o.placedAt)} />
                    <OrderField label="Total" value={formatMoneyWhole(o.total)} />
                  </Stack>
                </Stack>
              ))}
              <Row gap={1} align="center">
                <Text tone="text-muted" size="sm">
                  Showing {shownSoFar} of {data.total} orders
                </Text>
                {hasMore ? (
                  <>
                    <Text tone="text-muted" size="sm">
                      ·
                    </Text>
                    <button type="button" onClick={() => setPage((p) => p + 1)}>
                      <Text size="sm" weight="medium" tone="text-link">
                        View all
                      </Text>
                    </button>
                  </>
                ) : null}
              </Row>

              <OrderFilterSheet
                open={sheetOpen}
                filter={filter}
                tables={data.tables}
                resultCount={data.total}
                onApply={applyFilter}
                onClose={() => setSheetOpen(false)}
              />
            </Stack>
          )
        }}
      </QueryState>
    </Stack>
  )
}

/** One label/value row inside a mobile order card (36px tall, label left / value right). */
function OrderField({ label, value }: Readonly<{ label: string; value: React.ReactNode }>) {
  return (
    <Row align="center" style={{ paddingBlock: 8 }}>
      <Box style={{ flex: 1, minWidth: 0 }}>
        <Text tone="text-muted">{label}</Text>
      </Box>
      {typeof value === 'string' ? <Text>{value}</Text> : value}
    </Row>
  )
}

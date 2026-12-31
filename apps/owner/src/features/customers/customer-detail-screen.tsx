import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { formatMoneyWhole, ROUTES } from '@servd/core'
import {
  Box,
  CustomerProfile,
  FilterTabs,
  Grid,
  QueryState,
  Responsive,
  Row,
  StatCard,
  useToast,
} from '@servd/ui'
import type { CustomerProfileInfo } from '@servd/ui'
import { Phone, Calendar, Clock, DiningTable, QrCode } from '@icons'
import {
  useCustomer,
  useCustomerUsual,
  useCustomerNotes,
  useCustomerStaffNotes,
  useAddStaffNote,
  useDeleteCustomer,
} from './api/use-customers'
import type { CustomerHeader, UsualSummary } from './types/customers'
import { formatWhen, formatWhenTime, formatDateTime, formatDate } from './helpers/format-when'
import { OrderHistoryTab } from './parts/order-history-tab'
import { UsualOrdersTab } from './parts/usual-orders-tab'
import { MobileCustomerDetail } from './parts/mobile-customer-detail'
import { DeleteCustomerDialog } from './parts/delete-customer-dialog'

type TabId = 'orders' | 'usual'

/**
 * Owner · Customer detail (redesign — Figma 6338:120214).
 *
 * @route /owner/customers/:phone
 *
 * Two-column: a scrolling Main (2 tabs → 3 KPI stat cards → the active tab body) and a fixed 360px
 * Profile sidebar (avatar, name, Delete / Copy-number, the info list, kitchen note, staff-notes thread).
 * The sidebar stays 360px; Main grows to the page's max width.
 */
export function CustomerDetailScreen() {
  const params = useParams<{ phone: string }>()
  const phone = decodeURIComponent(params.phone ?? '')
  const navigate = useNavigate()
  const { toast } = useToast()

  const query = useCustomer(phone)
  const usual = useCustomerUsual(phone, true)
  const kitchenNotes = useCustomerNotes(phone, true)
  const staffNotes = useCustomerStaffNotes(phone)
  const addNote = useAddStaffNote(phone)
  const del = useDeleteCustomer()

  const [tab, setTab] = useState<TabId>('orders')
  const [confirmOpen, setConfirmOpen] = useState(false)

  const copyNumber = () => {
    const number = query.data?.phone || phone
    void navigator.clipboard?.writeText(number)
    toast(`${number} copied`, 'success')
  }

  const onAddNote = (body: string) => {
    addNote.mutate(body, {
      onError: () => toast('Could not add the note', 'error'),
    })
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

  const sidebarInfo = (c: CustomerHeader): CustomerProfileInfo[] => {
    const usualTable = usual.data?.summary.usualTable || c.firstVisitTable
    return [
      { icon: <Phone size={16} />, label: 'Phone number', value: c.phone, valueBrand: true },
      { icon: <Calendar size={16} />, label: 'First visit', value: formatDateTime(c.firstVisit) },
      { icon: <Clock size={16} />, label: 'Last order', value: formatWhenTime(c.lastOrder) },
      ...(usualTable
        ? [{ icon: <DiningTable size={16} />, label: 'Usual table', value: usualTable }]
        : []),
      ...(usualTable
        ? [{ icon: <QrCode size={16} />, label: 'Shared at', value: `${usualTable} QR code` }]
        : []),
    ]
  }

  const kitchenNote = () => {
    const rows = kitchenNotes.data ?? []
    if (rows.length === 0) return undefined
    const latest = rows[0]
    if (!latest) return undefined
    return {
      quote: `“${latest.note}”`,
      meta: `Left on ${rows.length} order${rows.length === 1 ? '' : 's'} · last ${formatWhen(latest.placedAt).toLowerCase()}`,
    }
  }

  return (
    <Box
      style={{
        paddingInline: 'clamp(24px, 6vw, 96px)',
        paddingTop: 48,
        paddingBottom: 24,
      }}
    >
      <QueryState
        query={query}
        skeleton={
          <Row align="start">
            <Box style={{ flex: 1, minWidth: 0, paddingRight: 48 }}>
              <Grid cols={3} gap={4}>
                <StatCard loading label="" value="" />
                <StatCard loading label="" value="" />
                <StatCard loading label="" value="" />
              </Grid>
            </Box>
            <Box style={{ width: 360, flexShrink: 0 }} />
          </Row>
        }
      >
        {(c: CustomerHeader) => {
          const info = sidebarInfo(c)
          const note = kitchenNote()
          const notes = (staffNotes.data ?? []).map((n) => ({
            id: n.id,
            author: n.author,
            when: formatWhenTime(n.createdAt),
            body: n.body,
          }))

          return (
            <Responsive
              mobile={
                <MobileCustomerDetail
                  phone={phone}
                  customer={c}
                  info={info}
                  kitchenNote={note}
                  staffNotes={notes}
                  onAddNote={onAddNote}
                  addingNote={addNote.isPending}
                  notesLoading={staffNotes.isLoading}
                  usualTab={<UsualOrdersTab phone={phone} firstVisit={c.firstVisit} />}
                  onCopyNumber={copyNumber}
                  onDelete={() => setConfirmOpen(true)}
                />
              }
              desktop={
                <Row align="start">
                  {/* Main column — grows to the available width. */}
                  <Box style={{ flex: 1, minWidth: 0, paddingRight: 48 }}>
                    <Row>
                      <FilterTabs<TabId>
                        label="Customer detail"
                        value={tab}
                        onChange={setTab}
                        tabs={[
                          { id: 'orders', label: 'Order history', count: c.visits },
                          { id: 'usual', label: 'Usually orders', count: c.usualCount },
                        ]}
                      />
                    </Row>

                    <Box style={{ marginTop: 28 }}>
                      <KpiRow tab={tab} customer={c} usual={usual.data?.summary} />
                    </Box>

                    <Box style={{ marginTop: 28 }}>
                      {tab === 'orders' ? (
                        <OrderHistoryTab phone={phone} />
                      ) : (
                        <UsualOrdersTab phone={phone} firstVisit={c.firstVisit} />
                      )}
                    </Box>
                  </Box>

                  {/* Profile sidebar — fixed 360px. */}
                  <Box style={{ width: 360, flexShrink: 0 }}>
                    <CustomerProfile
                      name={c.name || c.phone}
                      onDelete={() => setConfirmOpen(true)}
                      onCopyNumber={copyNumber}
                      info={info}
                      kitchenNote={note}
                      staffNotes={notes}
                      onAddNote={onAddNote}
                      addingNote={addNote.isPending}
                      notesLoading={staffNotes.isLoading}
                    />
                  </Box>
                </Row>
              }
            />
          )
        }}
      </QueryState>

      <DeleteCustomerDialog
        open={confirmOpen}
        name={query.data?.name || phone}
        loading={del.isPending}
        onConfirm={onDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </Box>
  )
}

/** The three KPI stat cards, which swap between the Order-history and Usually-orders tabs.
 * Order history (Figma 6338:121966): Total orders / Total spent / Average order.
 * Usually orders (Figma 6340:122525): Usual table / Spent per visit / Takeaway. */
function KpiRow({
  tab,
  customer: c,
  usual,
}: Readonly<{ tab: TabId; customer: CustomerHeader; usual: UsualSummary | undefined }>) {
  if (tab === 'orders') {
    return (
      <Grid cols={3} gap={4}>
        <StatCard label="Total orders" value={String(c.visits)} meta={`Last order ${formatWhenTime(c.lastOrder).toLowerCase()}`} />
        <StatCard label="Total spent" value={formatMoneyWhole(c.totalSpent)} meta={`Since ${formatDate(c.firstVisit)}`} />
        <StatCard label="Average order" value={formatMoneyWhole(c.averageOrder)} meta="About 4 items each time" />
      </Grid>
    )
  }
  const usualTable = usual?.usualTable ?? ''
  const tableVisits = usual?.usualTableVisits ?? 0
  const takeaway = usual?.takeawayVisits ?? 0
  const total = tableVisits + takeaway
  return (
    <Grid cols={3} gap={4}>
      <StatCard
        label="Usual table"
        value={usualTable || 'Takeaway'}
        meta={usualTable ? `${tableVisits} of ${total} visits` : `${total} visits`}
      />
      <StatCard label="Spent per visit" value={formatMoneyWhole(c.averageOrder)} meta="About 4 items" />
      <StatCard
        label="Takeaway"
        value={`${takeaway} of ${total}`}
        meta={takeaway * 2 <= total ? 'Mostly dine-in' : 'Mostly takeaway'}
      />
    </Grid>
  )
}

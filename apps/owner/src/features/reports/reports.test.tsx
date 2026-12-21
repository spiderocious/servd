import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { ExportJobsProvider, QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { ReportsSummaryScreen } from './reports-summary-screen'
import { ReportsSalesScreen } from './reports-sales-screen'
import { ReportsOrdersScreen } from './reports-orders-screen'
import { ReportsPaymentsScreen } from './reports-payments-screen'
import { ReportsWaiterCallsScreen } from './reports-waiter-calls-screen'

function renderScreen(ui: React.ReactElement, path: string) {
  return render(
    <QueryProvider>
      <ToastProvider>
        {/* The report screens' Export buttons read the app-level exports tray (task 37). */}
        <ExportJobsProvider>
          <MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>
        </ExportJobsProvider>
      </ToastProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})

describe('Reports · Summary (mock mode)', () => {
  it('shows the KPI tiles and the top-sellers table', async () => {
    renderScreen(<ReportsSummaryScreen />, '/owner/reports')
    expect(await screen.findByRole('heading', { name: /Report summary/ })).toBeInTheDocument()
    // Headline tiles — assert the uniquely-labelled ones.
    expect(await screen.findByText('No. of sales')).toBeInTheDocument()
    expect(screen.getByText('Total sales value')).toBeInTheDocument()
    expect(screen.getByText('Items sold')).toBeInTheDocument()
    // Top-sellers table renders once items resolve.
    expect(await screen.findByRole('table', { name: 'Top selling items' })).toBeInTheDocument()
  })

  it('has a reports section tab bar', async () => {
    renderScreen(<ReportsSummaryScreen />, '/owner/reports')
    const tablist = await screen.findByRole('tablist', { name: 'Reports' })
    expect(within(tablist).getByRole('tab', { name: 'Summary', selected: true })).toBeInTheDocument()
    expect(within(tablist).getByRole('tab', { name: 'Waiter calls' })).toBeInTheDocument()
  })
})

describe('Reports · Sales (mock mode)', () => {
  it('renders the money breakdown tiles and sales-by-item table', async () => {
    renderScreen(<ReportsSalesScreen />, '/owner/reports/sales')
    expect(await screen.findByRole('heading', { name: 'Sales report' })).toBeInTheDocument()
    expect(await screen.findByText('Service charge (5%)')).toBeInTheDocument()
    expect(screen.getByText('VAT collected (7.5%)')).toBeInTheDocument()
    // Item breakdown renders once items resolve.
    expect(await screen.findByRole('table', { name: 'Sales by item' })).toBeInTheDocument()
  })
})

describe('Reports · By order (mock mode)', () => {
  it('lists orders and filters by search', async () => {
    renderScreen(<ReportsOrdersScreen />, '/owner/reports/orders')
    expect(await screen.findByRole('heading', { name: 'Sales by order' })).toBeInTheDocument()
    expect(await screen.findByText('SV-2481')).toBeInTheDocument()
    await userEvent.type(screen.getByRole('textbox', { name: /Search order or payment ref/ }), 'SV-2468')
    expect(await screen.findByText('SV-2468')).toBeInTheDocument()
    expect(screen.queryByText('SV-2481')).not.toBeInTheDocument()
  })
})

describe('Reports · Payments (mock mode)', () => {
  it('shows one share card per payment method', async () => {
    renderScreen(<ReportsPaymentsScreen />, '/owner/reports/payments')
    expect(await screen.findByRole('heading', { name: 'Sales by payment method' })).toBeInTheDocument()
    // Each method's share meter is a card; "Card"/"Bank transfer" also appear in the filter + table,
    // so assert on the meters (one per method card) rather than the ambiguous labels.
    expect((await screen.findAllByText('Bank transfer')).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('meter').length).toBeGreaterThan(0)
    // Recent payments table renders once the orders report resolves.
    expect(await screen.findByRole('table', { name: 'Recent payments' })).toBeInTheDocument()
  })
})

describe('Reports · Waiter calls (mock mode)', () => {
  it('shows the breakdowns and an honest empty "All requests" list', async () => {
    renderScreen(<ReportsWaiterCallsScreen />, '/owner/reports/waiter-calls')
    expect(await screen.findByRole('heading', { name: 'Waiter calls' })).toBeInTheDocument()
    // By-waiter + why-called breakdowns.
    expect(await screen.findByText('Ngozi Okafor')).toBeInTheDocument()
    expect(screen.getByText('Why guests called')).toBeInTheDocument()
    // There is no per-call-record backend endpoint yet (useWaiterCallsRequests resolves to []), so the
    // "All requests" list shows its empty state instead of rows / a detail drawer.
    expect(await screen.findByText('No waiter calls yet')).toBeInTheDocument()
  })
})

import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { FinanceSalesScreen } from './finance-sales-screen'
import { PayoutRequestsScreen } from './payout-requests-screen'
import { PayoutAccountsScreen } from './payout-accounts-screen'

function renderAt(ui: React.ReactElement, path: string, routePath = path) {
  return render(
    <QueryProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route path={routePath} element={ui} />
          </Routes>
        </MemoryRouter>
      </ToastProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})

describe('Finance · Sales (mock mode)', () => {
  it('shows KPI tiles, the payment mix, and the sales archive', async () => {
    renderAt(<FinanceSalesScreen />, '/owner/payouts')
    expect(await screen.findByRole('heading', { name: 'Finance', level: 1 })).toBeInTheDocument()
    expect(await screen.findByText('Total sales')).toBeInTheDocument()
    expect(screen.getByText('How guests paid')).toBeInTheDocument()
    expect(await screen.findByRole('table', { name: 'Sales history' })).toBeInTheDocument()
    expect(await screen.findByText('#SV-2486')).toBeInTheDocument()
  })

  it('opens a sale drawer with the breakdown', async () => {
    renderAt(<FinanceSalesScreen />, '/owner/payouts')
    await userEvent.click(await screen.findByText('#SV-2485'))
    const dialog = await screen.findByRole('dialog')
    // The drawer opens immediately on click but its content is a separate fetch — wait for it.
    expect(await within(dialog).findByText('Net received')).toBeInTheDocument()
    expect(within(dialog).getByText('Subtotal')).toBeInTheDocument()
  })
})

describe('Finance · Payout requests (mock mode)', () => {
  it('shows the balance and the payouts table', async () => {
    renderAt(<PayoutRequestsScreen />, '/owner/payouts/requests')
    expect(await screen.findByRole('heading', { name: 'Payout requests' })).toBeInTheDocument()
    expect(await screen.findByText('Available balance')).toBeInTheDocument()
    expect(await screen.findByRole('table', { name: 'Payout requests' })).toBeInTheDocument()
  })

  it('deep-links a payout into the drawer', async () => {
    renderAt(
      <PayoutRequestsScreen />,
      '/owner/payouts/requests/po_03',
      '/owner/payouts/requests/:payoutId',
    )
    const dialog = await screen.findByRole('dialog')
    expect(await within(dialog).findByText('Amount')).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Approve' })).toBeInTheDocument()
  })
})

describe('Finance · Payout accounts (mock mode)', () => {
  it('lists accounts and resolves a new one in the add modal', async () => {
    renderAt(<PayoutAccountsScreen />, '/owner/payouts/accounts')
    expect(await screen.findByRole('heading', { name: 'Payout accounts' })).toBeInTheDocument()
    expect(await screen.findByText('••••4417')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Add account/ }))
    const dialog = await screen.findByRole('dialog')
    // Mock name-enquiry: a 10-digit number NOT ending in 0 resolves (ends-in-0 → not found, by design).
    await userEvent.type(within(dialog).getByRole('textbox', { name: /Account number/ }), '0123456781')
    // Name-enquiry resolves the account holder's name. The resolve is debounced and the mock adds
    // 150–400ms latency on top, so allow a generous window (the default 1s can race the debounce).
    expect(await within(dialog).findByText('Your Restaurant Ltd', {}, { timeout: 4000 })).toBeInTheDocument()
  })
})

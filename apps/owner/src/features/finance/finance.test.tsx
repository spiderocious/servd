import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ExportJobsProvider, QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { FinanceSalesScreen } from './finance-sales-screen'
import { PayoutRequestsScreen } from './payout-requests-screen'
import { PayoutAccountsScreen } from './payout-accounts-screen'

function renderAt(ui: React.ReactElement, path: string, routePath = path) {
  return render(
    <QueryProvider>
      <ToastProvider>
        {/* The Sales screen's Export button reads the app-level exports tray (task 37). */}
        <ExportJobsProvider>
          <MemoryRouter initialEntries={[path]}>
            <Routes>
              <Route path={routePath} element={ui} />
            </Routes>
          </MemoryRouter>
        </ExportJobsProvider>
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
  async function openAndFill(number: string) {
    renderAt(<PayoutAccountsScreen />, '/owner/payouts/accounts')
    expect(await screen.findByRole('heading', { name: 'Payout accounts' })).toBeInTheDocument()
    expect(await screen.findByText('••••4417')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Add account/ }))
    const dialog = await screen.findByRole('dialog')
    await userEvent.type(within(dialog).getByRole('textbox', { name: /Account number/ }), number)
    return dialog
  }

  it('resolves the name live, then asks for an emailed code, and a wrong code saves nothing', async () => {
    // Mock name-enquiry: a 10-digit number NOT ending in 0 resolves (ends-in-0 → not found, by design).
    const dialog = await openAndFill('0123456781')
    // The resolve is debounced and the mock adds 150–400ms latency, so allow a generous window.
    expect(await within(dialog).findByText('Your Restaurant Ltd', {}, { timeout: 4000 })).toBeInTheDocument()

    await userEvent.click(within(dialog).getByRole('button', { name: 'Continue' }))
    expect(await within(dialog).findByText(/o\*\*\*@servd\.test/, {}, { timeout: 4000 })).toBeInTheDocument()

    // Wrong code → inline error, account NOT added.
    const boxes = within(dialog).getAllByRole('textbox')
    await userEvent.click(boxes[0] as HTMLElement)
    await userEvent.keyboard('000000')
    expect(await within(dialog).findByText(/isn't right/, {}, { timeout: 4000 })).toBeInTheDocument()
    expect(screen.queryByText('••••6781')).not.toBeInTheDocument()
  })

  it('saves the account once the right code is entered', async () => {
    const dialog = await openAndFill('0123456782')
    expect(await within(dialog).findByText('Your Restaurant Ltd', {}, { timeout: 4000 })).toBeInTheDocument()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Continue' }))
    await within(dialog).findByText(/o\*\*\*@servd\.test/, {}, { timeout: 4000 })
    const boxes = within(dialog).getAllByRole('textbox')
    await userEvent.click(boxes[0] as HTMLElement)
    await userEvent.keyboard('123456')
    expect(await screen.findByText('••••6782', {}, { timeout: 4000 })).toBeInTheDocument()
  })
})

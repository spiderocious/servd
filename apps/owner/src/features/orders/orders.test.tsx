import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { OrdersScreen } from './orders-screen'

function renderScreen() {
  return render(
    <QueryProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={['/owner/orders']}>
          <OrdersScreen />
        </MemoryRouter>
      </ToastProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})

describe('OrdersScreen (mock mode)', () => {
  it('shows the stage tabs and the incoming orders', async () => {
    renderScreen()
    expect(await screen.findByRole('heading', { name: 'Orders' })).toBeInTheDocument()
    const tablist = await screen.findByRole('tablist', { name: 'Order stages' })
    expect(within(tablist).getByRole('tab', { name: /Incoming/ })).toBeInTheDocument()
    // The two seeded incoming orders render their refs.
    expect(await screen.findByText('SV-2491')).toBeInTheDocument()
    expect(screen.getByText('SV-2490')).toBeInTheDocument()
  })

  it('switches to the Preparing tab and shows its order', async () => {
    renderScreen()
    await screen.findByText('SV-2491')
    await userEvent.click(screen.getByRole('tab', { name: /Preparing/ }))
    // The seeded preparing order (over its prep target).
    expect(await screen.findByText('SV-2489')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('opens the order detail modal from View order', async () => {
    renderScreen()
    await screen.findByText('SV-2491')
    const [viewBtn] = screen.getAllByRole('button', { name: 'View order' })
    await userEvent.click(viewBtn!)
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText('Total')).toBeInTheDocument()
  })

  it('cancels an order through a "Cancel order" confirmation (C-01), with no "Void" wording left', async () => {
    renderScreen()
    await screen.findByText('SV-2491')
    expect(screen.queryByRole('button', { name: /void/i })).not.toBeInTheDocument()
    const [cancelBtn] = screen.getAllByRole('button', { name: 'Cancel order' })
    await userEvent.click(cancelBtn!)
    const dialog = await screen.findByRole('alertdialog')
    expect(within(dialog).getByText(/^Cancel this order for /)).toBeInTheDocument()
    expect(within(dialog).queryByText(/void/i)).not.toBeInTheDocument()
    // The dismiss button says "Keep order" so it can't be confused with the destructive "Cancel order".
    expect(within(dialog).getByRole('button', { name: 'Keep order' })).toBeInTheDocument()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel order' }))
    // The order leaves the board and the toast says cancelled.
    expect(await screen.findByText(/order was cancelled/)).toBeInTheDocument()
  })
})

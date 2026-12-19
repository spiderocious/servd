import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { DashboardScreen } from './dashboard-screen'

function renderScreen() {
  return render(
    <QueryProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={['/owner/dashboard']}>
          <Routes>
            <Route path="/owner/dashboard" element={<DashboardScreen />} />
            <Route path="/owner/reports" element={<div>Reports</div>} />
          </Routes>
        </MemoryRouter>
      </ToastProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})

describe('DashboardScreen (mock mode)', () => {
  it('renders the welcome header and the KPI stat cards from the summary fixture', async () => {
    renderScreen()
    expect(await screen.findByRole('heading', { name: /Welcome back/ })).toBeInTheDocument()
    // The three KPI labels render once the summary query resolves.
    expect(await screen.findByText('Gross sales')).toBeInTheDocument()
    // Figma stat set (173:6867): Gross sales / Avg prep time / Number of orders.
    expect(screen.getByText('Avg prep time')).toBeInTheDocument()
    expect(screen.getByText('Number of orders')).toBeInTheDocument()
  })

  it('shows the setup checklist and the best/lowest seller cards', async () => {
    renderScreen()
    expect(await screen.findByText(/Finish setting up/)).toBeInTheDocument()
    expect(await screen.findByText('Best selling item')).toBeInTheDocument()
    expect(screen.getByText('Lowest selling item')).toBeInTheDocument()
  })

  it('renders the weekly sales chart section', async () => {
    renderScreen()
    // Figma rebuild: the dashboard chart is the weekly gross chart with a busiest-day caption.
    expect(await screen.findByText('Gross sales this week')).toBeInTheDocument()
  })

  it('offers a download-sales-report action in the header', async () => {
    renderScreen()
    // Figma rebuild dropped the AI-Snap promo banner; the header CTA is "Download sales report".
    expect(
      await screen.findByRole('button', { name: /Download sales report/ }),
    ).toBeInTheDocument()
  })

  it('lets the user change the date range', async () => {
    renderScreen()
    await screen.findByText('Gross sales')
    // The DateRangePicker trigger shows the current range label.
    const trigger = screen.getByRole('button', { name: /Last 7 days/ })
    await userEvent.click(trigger)
    // DateRangePicker options render as menuitemradio (each carries a selected state).
    await userEvent.click(await screen.findByRole('menuitemradio', { name: /Last 30 days/ }))
    expect(screen.getByRole('button', { name: /Last 30 days/ })).toBeInTheDocument()
  })
})

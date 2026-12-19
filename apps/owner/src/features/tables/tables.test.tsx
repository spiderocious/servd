import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { TablesScreen } from './tables-screen'

function renderScreen() {
  return render(
    <QueryProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={['/owner/tables']}>
          <TablesScreen />
        </MemoryRouter>
      </ToastProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})

describe('TablesScreen (mock mode)', () => {
  it('lists the seeded tables with areas and status', async () => {
    renderScreen()
    expect(await screen.findByRole('heading', { name: /Tables/ })).toBeInTheDocument()
    // Table labels come from the fixtures (tbl_01.. → "Table 1" etc).
    expect(await screen.findByText('Table 1')).toBeInTheDocument()
    expect(screen.getByText('Takeaway counter')).toBeInTheDocument()
  })

  it('filters tables by the search box', async () => {
    renderScreen()
    await screen.findByText('Table 1')
    await userEvent.type(screen.getByRole('textbox', { name: /Search tables/ }), 'takeaway')
    expect(screen.getByText('Takeaway counter')).toBeInTheDocument()
    expect(screen.queryByText('Table 1')).not.toBeInTheDocument()
  })

  it('opens the New table drawer', async () => {
    renderScreen()
    await userEvent.click(screen.getByRole('button', { name: /New table/ }))
    expect(await screen.findByRole('textbox', { name: /Table name/ })).toBeInTheDocument()
  })
})

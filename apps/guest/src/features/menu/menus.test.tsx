import { beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { MenuScreen } from './menu-screen'
import { ThemeProvider } from '../../app/theme/theme-provider'

function renderMenu(code: string) {
  return render(
    <QueryProvider>
      <ThemeProvider>
        <ToastProvider>
          <MemoryRouter initialEntries={[`/${code}`]}>
            <Routes>
              <Route path="/:code" element={<MenuScreen />} />
            </Routes>
          </MemoryRouter>
        </ToastProvider>
      </ThemeProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})
beforeEach(() => window.sessionStorage.setItem('servd.menu.welcomed.T7', '1'))

const SLOW = { timeout: 5000 }

describe('Several live menus on one table', () => {
  it('shows a tab per visible menu; switching shows that menu and its schedule', async () => {
    const user = userEvent.setup()
    renderMenu('T7')

    const dinner = await screen.findByRole('tab', { name: 'Dinner' }, SLOW)
    const drinks = screen.getByRole('tab', { name: 'Drinks' })
    expect(dinner).toHaveAttribute('aria-selected', 'true')
    // the food menu is always served → no schedule line; Drinks is food-less
    expect(screen.queryByText(/Served /)).not.toBeInTheDocument()
    expect(screen.getAllByText('Peppersoups').length).toBeGreaterThan(0)
    expect(screen.queryByText('Chapman')).not.toBeInTheDocument()

    await user.click(drinks)
    expect(drinks).toHaveAttribute('aria-selected', 'true')
    expect(await screen.findByText(/Served Every day · 10am to 11pm/)).toBeInTheDocument()
    expect(screen.getAllByText('Chapman').length).toBeGreaterThan(0)
    expect(screen.queryByText('Catfish peppersoup')).not.toBeInTheDocument()
  })

  it('search looks across every visible menu', async () => {
    const user = userEvent.setup()
    renderMenu('T7')
    await screen.findByRole('tab', { name: 'Dinner' }, SLOW)

    await user.type(screen.getByRole('textbox', { name: 'Search products' }), 'chapman')
    await waitFor(() => expect(screen.getAllByText('Chapman').length).toBeGreaterThan(0))
    // the section title names the menu the dish is on when there are several
    expect(screen.getByText('Drinks · Drinks')).toBeInTheDocument()
  })
})

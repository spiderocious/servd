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
  it('flattens every visible menu into one chip row and one continuous list (B-07)', async () => {
    renderMenu('T7')

    // No per-menu tabs any more — one row of chips covering the categories of ALL live menus.
    await screen.findAllByText('Peppersoups', undefined, SLOW)
    expect(screen.queryByRole('tab')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Peppersoups' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Drinks' })).toBeInTheDocument()
    // dishes from both menus render in the same list
    expect(screen.getAllByText('Catfish peppersoup').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Chapman').length).toBeGreaterThan(0)
  })

  it('search looks across every visible menu', async () => {
    const user = userEvent.setup()
    renderMenu('T7')
    await screen.findAllByText('Peppersoups', undefined, SLOW)

    await user.type(screen.getByRole('textbox', { name: 'Search products' }), 'chapman')
    await waitFor(() => expect(screen.getAllByText('Chapman').length).toBeGreaterThan(0))
    expect(screen.queryByText('Catfish peppersoup')).not.toBeInTheDocument()
  })
})

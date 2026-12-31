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
beforeEach(() => window.sessionStorage.clear())

describe('Welcome card (Figma 6244:107304)', () => {
  it('shows after a scan with the branch address, and Continue dismisses it for the visit', async () => {
    const view = renderMenu('T9')
    const card = await screen.findByRole('dialog', { name: 'Welcome to The Peppersoup Villa' }, { timeout: 5000 })
    expect(card).toHaveTextContent('You’re at Table 2')
    expect(card).toHaveTextContent('12 Bodija Market Road, Bodija, Ibadan')

    await userEvent.click(screen.getByRole('button', { name: 'See the menu' }))
    await waitFor(() => expect(screen.queryByRole('dialog', { name: /Welcome to/ })).not.toBeInTheDocument())

    // a refresh within the same visit does not show it again
    view.unmount()
    renderMenu('T9')
    await screen.findByRole('heading', { name: 'The Peppersoup Villa' }, { timeout: 5000 })
    expect(screen.queryByRole('dialog', { name: /Welcome to/ })).not.toBeInTheDocument()
  })
})

import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { MenuListScreen } from './menu-list-screen'

function renderScreen() {
  return render(
    <QueryProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={['/owner/menu']}>
          <Routes>
            <Route path="/owner/menu" element={<MenuListScreen />} />
            <Route path="/owner/menu/:groupId" element={<div>Group detail</div>} />
          </Routes>
        </MemoryRouter>
      </ToastProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})

describe('Menus list · batch actions (mock mode)', () => {
  it('selecting menus shows Turn on / Turn off / Delete, and Turn on publishes them', async () => {
    renderScreen()
    await screen.findByText('Weekend specials')

    const row = screen.getByText('Weekend specials').closest('tr')!
    await userEvent.click(within(row).getByRole('checkbox', { name: /Select row/i }))

    const bar = await screen.findByRole('toolbar', { name: '1 selected' })
    expect(within(bar).getByRole('button', { name: 'Turn off' })).toBeDisabled() // it's already off
    expect(within(bar).getByRole('button', { name: 'Delete' })).toBeInTheDocument()
    await userEvent.click(within(bar).getByRole('button', { name: 'Turn on' }))

    expect(await screen.findByText('Turned on (1 menu)')).toBeInTheDocument()
    expect(await screen.findByRole('switch', { name: /Unpublish Weekend specials/ })).toBeChecked()
  })

  it('Delete asks first', async () => {
    renderScreen()
    await screen.findByText('Dinner menu')
    const row = screen.getByText('Dinner menu').closest('tr')!
    await userEvent.click(within(row).getByRole('checkbox', { name: /Select row/i }))
    await userEvent.click(within(await screen.findByRole('toolbar')).getByRole('button', { name: 'Delete' }))
    expect(await screen.findByText('Delete 1 menu?')).toBeInTheDocument()
  })
})

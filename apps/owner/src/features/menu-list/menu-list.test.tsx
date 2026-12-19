import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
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
            <Route path="/owner/menu/add" element={<div>Add menu</div>} />
          </Routes>
        </MemoryRouter>
      </ToastProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})

describe('MenuListScreen (mock mode)', () => {
  it('lists the seeded menu groups with their live state', async () => {
    renderScreen()
    expect(await screen.findByText('Lunch menu')).toBeInTheDocument()
    expect(screen.getByText('Dinner menu')).toBeInTheDocument()
    expect(screen.getByText('Weekend specials')).toBeInTheDocument()
    // The Lunch group is live → its switch is checked.
    expect(screen.getByRole('switch', { name: /Unpublish Lunch menu/ })).toBeChecked()
    // Weekend specials is a draft → unchecked.
    expect(screen.getByRole('switch', { name: /Publish Weekend specials/ })).not.toBeChecked()
  })

  it('filters groups by the search box', async () => {
    renderScreen()
    await screen.findByText('Lunch menu')
    await userEvent.type(screen.getByRole('textbox', { name: /Search menu groups/ }), 'dinner')
    expect(screen.getByText('Dinner menu')).toBeInTheDocument()
    expect(screen.queryByText('Lunch menu')).not.toBeInTheDocument()
  })

  it('optimistically toggles a group live off', async () => {
    renderScreen()
    await screen.findByText('Lunch menu')
    const sw = screen.getByRole('switch', { name: /Unpublish Lunch menu/ })
    await userEvent.click(sw)
    await waitFor(() => expect(screen.getByRole('switch', { name: /Publish Lunch menu/ })).not.toBeChecked())
  })
})

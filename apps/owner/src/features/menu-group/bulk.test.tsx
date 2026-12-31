import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { MenuGroupScreen } from './menu-group-screen'

function renderScreen(groupId: string) {
  return render(
    <QueryProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={[`/owner/menu/${groupId}`]}>
          <Routes>
            <Route path="/owner/menu/:groupId" element={<MenuGroupScreen />} />
          </Routes>
        </MemoryRouter>
      </ToastProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})

// The Dinner menu (2 dishes: "Seafood okra & eba" in Mains, "Fried plantain (dodo)" in Sides) so the
// mutating mock doesn't disturb the Lunch-menu tests.
describe('Menu group · batch actions (mock mode)', () => {
  it('the row ⋮ has one "Move to category…" (not one entry per category) and moves through the picker', async () => {
    renderScreen('mg_dinner_0002')
    await screen.findByText('Fried plantain (dodo)')

    const row = screen.getByText('Fried plantain (dodo)').closest('tr')!
    // The picker needs the categories query (the row shows "Uncategorized" until it lands).
    await within(row).findByText('Sides')
    await userEvent.click(within(row).getByRole('button', { name: /Row actions/i }))
    expect(screen.queryByRole('menuitem', { name: /Move to Mains/i })).toBeNull()
    await userEvent.click(await screen.findByRole('menuitem', { name: /Move to category/i }))

    const dialog = await screen.findByRole('dialog', { name: /Move 1 dish to a category/i })
    await userEvent.selectOptions(within(dialog).getByLabelText('Category'), 'Mains')
    await userEvent.click(within(dialog).getByRole('button', { name: /Move 1 dish/i }))

    expect(await screen.findByText(/Fried plantain \(dodo\) moved to Mains/)).toBeInTheDocument()
  })

  it('select two dishes → the bar shows → Mark sold out applies to both in one request', async () => {
    renderScreen('mg_dinner_0002')
    await screen.findByText('Seafood okra & eba')

    expect(screen.queryByRole('toolbar')).toBeNull()
    await userEvent.click(screen.getByRole('checkbox', { name: /Select all rows/i }))

    const bar = await screen.findByRole('toolbar', { name: '2 selected' })
    for (const label of ['Duplicate', 'Mark sold out', 'Hide from guest menu', 'Move to…', 'Delete']) {
      expect(within(bar).getByRole('button', { name: label })).toBeInTheDocument()
    }
    await userEvent.click(within(bar).getByRole('button', { name: 'Mark sold out' }))

    expect(await screen.findByText('Marked sold out (2 dishes)')).toBeInTheDocument()
    await waitFor(() => expect(screen.getAllByText('Sold out').length).toBeGreaterThanOrEqual(2))
    // Done → selection cleared → bar gone.
    expect(screen.queryByRole('toolbar')).toBeNull()
  })

  it('a filter change clears the selection so a batch action never hits hidden dishes', async () => {
    renderScreen('mg_dinner_0002')
    await screen.findByText('Seafood okra & eba')
    await userEvent.click(screen.getByRole('checkbox', { name: /Select all rows/i }))
    expect(await screen.findByRole('toolbar')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('tab', { name: /Categories/ }))
    await userEvent.click(screen.getByRole('tab', { name: /All items/ }))
    expect(screen.queryByRole('toolbar')).toBeNull()
  })
})

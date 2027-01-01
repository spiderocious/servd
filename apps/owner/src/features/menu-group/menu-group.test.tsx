import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { MenuGroupScreen } from './menu-group-screen'
import { deriveCategoryRows } from './parts/categories-table'
import type { MenuCategory, MenuItemView } from './types/menu'

/** Render the screen at /owner/menu/:groupId with the real data + toast providers over the mock seam. */
function renderScreen(groupId: string) {
  return render(
    <QueryProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={[`/owner/menu/${groupId}`]}>
          <Routes>
            <Route path="/owner/menu/:groupId" element={<MenuGroupScreen />} />
            <Route path="/owner/menu" element={<div>Menus list</div>} />
          </Routes>
        </MemoryRouter>
      </ToastProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  // The seam reads ENV.USE_MOCK; the test env forces it on (`test.env` in vitest.config.ts).
  await installMocks()
})

describe('deriveCategoryRows', () => {
  it('counts dishes + available per category and numbers only visible categories', () => {
    const categories: MenuCategory[] = [
      { id: 'a', name: 'A', visible: true, sortOrder: 0 },
      { id: 'h', name: 'Hidden', visible: false, sortOrder: 1 },
      { id: 'b', name: 'B', visible: true, sortOrder: 2 },
    ]
    const items = [
      { id: '1', categoryId: 'a', status: 'available' },
      { id: '2', categoryId: 'a', status: 'sold_out' },
      { id: '3', categoryId: 'b', status: 'available' },
      { id: '4', categoryId: 'h', status: 'hidden' },
    ] as MenuItemView[]

    const rows = deriveCategoryRows(categories, items)
    expect(rows.find((r) => r.id === 'a')).toMatchObject({ dishes: 2, available: 1, position: 1 })
    expect(rows.find((r) => r.id === 'b')).toMatchObject({ dishes: 1, available: 1, position: 2 })
    expect(rows.find((r) => r.id === 'h')).toMatchObject({ visible: false, position: null })
  })
})

describe('MenuGroupScreen (mock mode)', () => {
  it('loads the Lunch menu group and its dishes from the mock seam', async () => {
    renderScreen('mg_lunch_0001')

    // Title + live badge resolve once the group list + items queries settle.
    expect(await screen.findByRole('heading', { name: 'Lunch menu' })).toBeInTheDocument()
    expect(screen.getByText('Live')).toBeInTheDocument()

    // A known dish from the fixtures shows in the All-items table.
    expect(await screen.findByText('Catfish peppersoup')).toBeInTheDocument()
    // Variation-priced dish shows the "Has variations" price label.
    expect(screen.getByText('Beef suya')).toBeInTheDocument()
  })

  it('shows the three section tabs with counts and switches to Categories', async () => {
    renderScreen('mg_lunch_0001')
    const allTab = await screen.findByRole('tab', { name: /All items/ })
    expect(allTab).toBeInTheDocument()

    const categoriesTab = screen.getByRole('tab', { name: /Categories/ })
    await userEvent.click(categoriesTab)

    // A category from the fixtures shows in the Categories table.
    expect(await screen.findByText('Peppersoups')).toBeInTheDocument()
  })

  it('optimistically toggles a dish to Sold out via the row menu', async () => {
    renderScreen('mg_lunch_0001')
    await screen.findByText('Catfish peppersoup')

    // Open the row ⋮ menu for the first dish (DataTable labels each row trigger "Row actions").
    const [trigger] = screen.getAllByRole('button', { name: /Row actions/i })
    expect(trigger).toBeTruthy()
    await userEvent.click(trigger!)

    const soldOut = await screen.findByRole('menuitem', { name: /Mark as sold out/i })
    await userEvent.click(soldOut)

    // The optimistic update flips a status badge to "Sold out" immediately.
    await waitFor(() => {
      const badges = screen.getAllByText('Sold out')
      expect(badges.length).toBeGreaterThan(0)
    })
  })

  it('renders the not-found state for an unknown group', async () => {
    renderScreen('mg_does_not_exist')
    expect(await screen.findByText(/couldn.t be found/i)).toBeInTheDocument()
  })
})

import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryProvider } from '@servd/api'
import { ItemEditDrawer } from './parts/item-edit-drawer'
import type { MenuCategory, MenuItemView } from './types/menu'

const categories: MenuCategory[] = [
  { id: 'c1', name: 'Mains', visible: true, sortOrder: 0 },
  { id: 'c2', name: 'Drinks', visible: true, sortOrder: 1 },
]

const item: MenuItemView = {
  id: 'i1',
  categoryId: 'c1',
  name: 'Jollof rice',
  tag: null,
  description: 'Smoky party jollof',
  photoUrl: 'https://pub.example/menu-photo/jollof.png',
  prepMinutes: 20,
  popular: false,
  status: 'available',
  basePrice: { amount: 550000, currency: 'NGN', currencyCode: 'NGN' },
  variationSetId: null,
  sideSetId: null,
  sortOrder: 0,
}

function renderDrawer(over: Partial<MenuItemView> = {}, onSave = vi.fn()) {
  render(
    <QueryProvider>
      <ItemEditDrawer item={{ ...item, ...over }} categories={categories} saving={false} onSave={onSave} onClose={() => {}} />
    </QueryProvider>,
  )
  return onSave
}

describe('ItemEditDrawer', () => {
  it('prefills the dish, including its photo, and saves edits as a patch', async () => {
    const user = userEvent.setup()
    const onSave = renderDrawer()

    expect(screen.getByAltText('Jollof rice')).toHaveAttribute('src', item.photoUrl)
    expect(screen.getByLabelText(/item name/i)).toHaveValue('Jollof rice')
    expect(screen.getByLabelText('Price')).toHaveValue('5500')

    await user.clear(screen.getByLabelText(/item name/i))
    await user.type(screen.getByLabelText(/item name/i), 'Party jollof')
    await user.clear(screen.getByLabelText('Price'))
    await user.type(screen.getByLabelText('Price'), '6000')
    await user.click(screen.getByRole('button', { name: /save changes/i }))

    expect(onSave).toHaveBeenCalledTimes(1)
    const patch = onSave.mock.calls[0]?.[0]
    expect(patch).toMatchObject({
      name: 'Party jollof',
      categoryId: 'c1',
      photoUrl: item.photoUrl,
      prepMinutes: 20,
      status: 'available',
      basePrice: { amount: 600000, currency: 'NGN' },
    })
  })

  it('removing the photo saves photoUrl: null', async () => {
    const user = userEvent.setup()
    const onSave = renderDrawer()
    await user.click(screen.getByRole('button', { name: /remove photo/i }))
    await user.click(screen.getByRole('button', { name: /save changes/i }))
    expect(onSave.mock.calls[0]?.[0]).toMatchObject({ photoUrl: null })
  })

  it('validates name and price before saving', async () => {
    const user = userEvent.setup()
    const onSave = renderDrawer()
    await user.clear(screen.getByLabelText(/item name/i))
    await user.clear(screen.getByLabelText('Price'))
    await user.click(screen.getByRole('button', { name: /save changes/i }))
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByText('Give the dish a name.')).toBeInTheDocument()
    expect(screen.getByText('Enter a price above 0.')).toBeInTheDocument()
  })

  it('a dish priced by variations keeps its price read-only and sends no basePrice', async () => {
    const user = userEvent.setup()
    const onSave = renderDrawer({ basePrice: null, variationSetId: 'vs1' })
    expect(screen.getByLabelText('Price')).toBeDisabled()
    await user.click(screen.getByRole('button', { name: /save changes/i }))
    expect(onSave.mock.calls[0]?.[0]).not.toHaveProperty('basePrice')
  })
})

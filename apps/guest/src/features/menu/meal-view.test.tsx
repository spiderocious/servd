import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MealView } from './widgets/meal-view'
import type { MenuItem } from '../../data/use-cart'

const money = (minor: number) => ({ amount: minor, currency: 'NGN', currencyCode: 'NGN' })

const item = {
  id: 'i1', name: 'Catfish peppersoup', tag: 'Catfish', description: 'Rich broth', photoUrl: null, prepMinutes: 20,
  popular: false, soldOut: false, basePrice: null, fromPrice: money(650000),
  variations: [
    { id: 'v1', label: 'Mild', price: money(650000), soldOut: false },
    { id: 'v2', label: 'Extra hot', price: money(700000), soldOut: false },
  ],
  sides: [],
} as unknown as MenuItem

describe('MealView (Figma 1:5697)', () => {
  it('shows category + tag chips and "From" until a required variation is chosen', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<MealView item={item} categoryName="Peppersoups" onClose={() => {}} onAdd={onAdd} />)

    expect(screen.getByText('Peppersoups')).toBeInTheDocument()
    expect(screen.getByText('Catfish')).toBeInTheDocument()
    expect(screen.getByText(/From ₦6,500\.00/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add to cart' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: /Variation/ }))
    await user.click(screen.getByRole('radio', { name: /Extra hot/ }))
    expect(screen.getByText('₦7,000.00', { selector: 'p' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    await user.click(screen.getByRole('button', { name: 'Add to cart' }))
    expect(onAdd).toHaveBeenCalledWith('v2', [], 2)
  })

  it('out-of-stock dishes cannot be added', () => {
    render(<MealView item={{ ...item, soldOut: true } as MenuItem} onClose={() => {}} onAdd={() => {}} />)
    expect(screen.getByRole('button', { name: 'Out of stock' })).toBeDisabled()
  })
})

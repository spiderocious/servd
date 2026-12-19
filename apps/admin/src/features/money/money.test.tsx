import { beforeAll, describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MoneyScreen } from './money-screen'
import { renderAt, setupMocks } from '../../test/render'

beforeAll(async () => {
  await setupMocks()
})

describe('Admin · MoneyScreen (mock mode)', () => {
  it('renders the refund and payout-retry action cards', async () => {
    renderAt(<MoneyScreen />, { path: '/admin/money', route: '/admin/money' })
    expect(screen.getByText('Issue a refund')).toBeInTheDocument()
    expect(screen.getByText('Retry a payout')).toBeInTheDocument()
  })

  it('a refund needs business + payment before review, then confirms the money movement', async () => {
    renderAt(<MoneyScreen />, { path: '/admin/money', route: '/admin/money' })
    await userEvent.click(screen.getByRole('button', { name: 'New refund' }))
    await screen.findByRole('dialog')
    const review = screen.getByRole('button', { name: 'Review refund' })
    expect(review).toBeDisabled()
    await userEvent.type(screen.getByLabelText(/Business ID/), 'biz_0001')
    await userEvent.type(screen.getByLabelText(/Payment ID/), 'pay_1')
    expect(screen.getByRole('button', { name: 'Review refund' })).toBeEnabled()
    await userEvent.click(screen.getByRole('button', { name: 'Review refund' }))
    // The confirm dialog states this moves real money.
    expect(await screen.findByText(/moves real money/)).toBeInTheDocument()
  })
})

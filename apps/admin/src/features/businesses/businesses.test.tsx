import { beforeAll, describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BusinessesScreen } from './businesses-screen'
import { BusinessDetailScreen } from './business-detail-screen'
import { renderAt, seedAdminSession, setupMocks } from '../../test/render'

beforeAll(async () => {
  await setupMocks()
  seedAdminSession()
})

describe('Admin · BusinessesScreen (mock mode)', () => {
  it('renders the businesses table with rows from the fixture', async () => {
    renderAt(<BusinessesScreen />, { path: '/admin/businesses', route: '/admin/businesses' })
    // First fixture business renders in the table.
    expect(await screen.findByText('Mama Put Kitchen')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Businesses' })).toBeInTheDocument()
  })

  it('filters by search', async () => {
    renderAt(<BusinessesScreen />, { path: '/admin/businesses', route: '/admin/businesses' })
    await screen.findByText('Mama Put Kitchen')
    const search = screen.getByPlaceholderText(/Search by name or slug/)
    await userEvent.type(search, 'Shiro')
    expect(await screen.findByText('Shiro')).toBeInTheDocument()
  })
})

describe('Admin · BusinessDetailScreen (mock mode)', () => {
  it('renders the detail and the suspend action for an active business', async () => {
    renderAt(<BusinessDetailScreen />, {
      path: '/admin/businesses/:id',
      route: '/admin/businesses/biz_0001',
    })
    expect(await screen.findByRole('heading', { name: 'Mama Put Kitchen' })).toBeInTheDocument()
    // Active business → a Suspend action is offered once the operator session (super_admin) resolves.
    expect(await screen.findByRole('button', { name: 'Suspend' })).toBeInTheDocument()
  })

  it('suspending requires a reason and then confirms', async () => {
    renderAt(<BusinessDetailScreen />, {
      path: '/admin/businesses/:id',
      route: '/admin/businesses/biz_0001',
    })
    await screen.findByRole('heading', { name: 'Mama Put Kitchen' })
    await userEvent.click(await screen.findByRole('button', { name: 'Suspend' }))
    await screen.findByRole('dialog')
    // Disabled until a reason is entered.
    expect(screen.getByRole('button', { name: 'Suspend business' })).toBeDisabled()
    await userEvent.type(screen.getByLabelText(/Reason/), 'Chargebacks')
    expect(screen.getByRole('button', { name: 'Suspend business' })).toBeEnabled()
  })

  it('keeps the whole reason as it is typed', async () => {
    // Regression guard: the Modal's focus/scroll-lock effect once depended on `onClose` (a new inline
    // arrow every parent render), so each keystroke that updated `reason` re-ran the effect and yanked
    // focus back to the panel — only the FIRST character of the reason survived. The field must hold
    // the full multi-word value as typed.
    renderAt(<BusinessDetailScreen />, {
      path: '/admin/businesses/:id',
      route: '/admin/businesses/biz_0001',
    })
    await screen.findByRole('heading', { name: 'Mama Put Kitchen' })
    await userEvent.click(await screen.findByRole('button', { name: 'Suspend' }))
    await screen.findByRole('dialog')
    const reason = screen.getByLabelText(/Reason/)
    await userEvent.type(reason, 'Chargeback ratio above threshold')
    expect(reason).toHaveValue('Chargeback ratio above threshold')
  })
})

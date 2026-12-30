import { beforeAll, describe, expect, it } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SupportScreen } from './support-screen'
import { renderAt, seedAdminSession, setupMocks } from '../../test/render'

beforeAll(async () => {
  await setupMocks()
  seedAdminSession()
})

describe('Admin · Support inbox (mock mode)', () => {
  it('lists tickets with status counts and filters by search', async () => {
    renderAt(<SupportScreen />, { path: '/admin/support', route: '/admin/support' })
    expect(await screen.findByText('SV-2470')).toBeInTheDocument()
    expect(screen.getByText('SV-2468')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Search the inbox'), 'SV-2468')
    await waitFor(() => expect(screen.queryByText('SV-2470')).not.toBeInTheDocument())
    expect(screen.getByText('SV-2468')).toBeInTheDocument()
  })

  it('opens a ticket, replies to the sender and adds an internal note the sender never sees', async () => {
    const user = userEvent.setup()
    renderAt(<SupportScreen />, { path: '/admin/support/:ticketId', route: '/admin/support/tk_2470' })
    expect(await screen.findByText(/re-print the QR code/, {}, { timeout: 4000 })).toBeInTheDocument()
    expect(screen.getByText(/QR token was regenerated/)).toBeInTheDocument() // the internal note is visible to the team

    await user.type(screen.getByLabelText('Write a reply'), 'All sorted on our side.')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(await screen.findByText('All sorted on our side.', {}, { timeout: 4000 })).toBeInTheDocument()

    await user.type(screen.getByLabelText('Add an internal note'), 'Followed up by phone.')
    await user.click(screen.getByRole('button', { name: 'Add note' }))
    expect(await screen.findByText('Followed up by phone.', {}, { timeout: 4000 })).toBeInTheDocument()
  })
})

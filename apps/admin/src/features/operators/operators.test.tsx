import { beforeAll, describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { OperatorsScreen } from './operators-screen'
import { renderAt, seedAdminSession, setupMocks } from '../../test/render'

beforeAll(async () => {
  await setupMocks()
  seedAdminSession()
})

describe('Admin · OperatorsScreen (mock mode)', () => {
  it('lists operators from the fixture', async () => {
    renderAt(<OperatorsScreen />, { path: '/admin/operators', route: '/admin/operators' })
    expect(await screen.findByText('Ada Okoro')).toBeInTheDocument()
    expect(screen.getByText('Tunde Balogun')).toBeInTheDocument()
  })

  it('opens the invite modal and requires an email', async () => {
    renderAt(<OperatorsScreen />, { path: '/admin/operators', route: '/admin/operators' })
    await screen.findByText('Ada Okoro')
    await userEvent.click(screen.getByRole('button', { name: /Invite operator/ }))
    await screen.findByRole('dialog')
    expect(screen.getByRole('button', { name: 'Send invite' })).toBeDisabled()
    await userEvent.type(screen.getByLabelText(/Work email/), 'new.op@servd.africa')
    expect(screen.getByRole('button', { name: 'Send invite' })).toBeEnabled()
  })

  // AD2-F2: deactivating an operator revokes console access, so it must go behind a confirm
  // (not fire immediately on the menu click).
  it('deactivating an operator asks for confirmation first', async () => {
    renderAt(<OperatorsScreen />, { path: '/admin/operators', route: '/admin/operators' })
    await screen.findByText('Ada Okoro')
    // Open Ada's row ⋮ menu (she is active in the fixture) and choose Deactivate.
    const firstRowMenu = screen.getAllByRole('button', { name: 'Row actions' })[0]!
    await userEvent.click(firstRowMenu)
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Deactivate' }))
    // A confirm alertdialog appears — the mutation has NOT fired yet.
    const confirm = await screen.findByRole('alertdialog')
    expect(confirm).toHaveTextContent('Deactivate Ada Okoro?')
    expect(screen.getByRole('button', { name: 'Deactivate' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
  })
})

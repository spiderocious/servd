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
})

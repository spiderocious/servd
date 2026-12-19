import { beforeAll, describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AuditScreen } from './audit-screen'
import { renderAt, setupMocks } from '../../test/render'

beforeAll(async () => {
  await setupMocks()
})

describe('Admin · AuditScreen (mock mode)', () => {
  it('renders audit rows from the fixture', async () => {
    renderAt(<AuditScreen />, { path: '/admin/audit', route: '/admin/audit' })
    expect(await screen.findByRole('heading', { name: 'Audit log' })).toBeInTheDocument()
    // The first fixture action is business.suspend.
    expect((await screen.findAllByText('business.suspend')).length).toBeGreaterThan(0)
  })

  it('filters by action', async () => {
    renderAt(<AuditScreen />, { path: '/admin/audit', route: '/admin/audit' })
    await screen.findByRole('heading', { name: 'Audit log' })
    await userEvent.selectOptions(screen.getByLabelText('Filter by action'), 'money.refund')
    expect((await screen.findAllByText('money.refund')).length).toBeGreaterThan(0)
  })
})

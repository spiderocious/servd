import { beforeAll, describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CodesScreen } from './codes-screen'
import { CodeDetailScreen } from './code-detail-screen'
import { renderAt, setupMocks } from '../../test/render'

beforeAll(async () => {
  await setupMocks()
})

describe('Admin · CodesScreen (mock mode)', () => {
  it('lists codes from the registry fixture', async () => {
    renderAt(<CodesScreen />, { path: '/admin/codes', route: '/admin/codes' })
    expect(await screen.findByText('SV-AUTH-ERR-0001')).toBeInTheDocument()
  })

  it('filters codes by search', async () => {
    renderAt(<CodesScreen />, { path: '/admin/codes', route: '/admin/codes' })
    await screen.findByText('SV-AUTH-ERR-0001')
    await userEvent.type(screen.getByPlaceholderText(/Search code/), 'PAYOUT')
    expect(await screen.findByText('SV-PAYOUT-OK-0001')).toBeInTheDocument()
    expect(screen.queryByText('SV-AUTH-ERR-0001')).not.toBeInTheDocument()
  })
})

describe('Admin · CodeDetailScreen (mock mode)', () => {
  it('traces a single code', async () => {
    renderAt(<CodeDetailScreen />, {
      path: '/admin/codes/:code',
      route: '/admin/codes/SV-PAY-ERR-0402',
    })
    expect(await screen.findByRole('heading', { name: 'SV-PAY-ERR-0402' })).toBeInTheDocument()
    expect(screen.getByText('The payment was declined.')).toBeInTheDocument()
  })
})

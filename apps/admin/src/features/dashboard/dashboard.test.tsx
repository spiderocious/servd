import { beforeAll, describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { DashboardScreen } from './dashboard-screen'
import { renderAt, setupMocks } from '../../test/render'

beforeAll(async () => {
  await setupMocks()
})

describe('Admin · DashboardScreen (mock mode)', () => {
  it('renders the KPI stat cards from the dashboard fixture', async () => {
    renderAt(<DashboardScreen />, { path: '/admin/dashboard', route: '/admin/dashboard' })
    expect(await screen.findByText('Total businesses')).toBeInTheDocument()
    expect(screen.getByText('Active subscriptions')).toBeInTheDocument()
    expect(screen.getByText('Payouts in flight')).toBeInTheDocument()
  })

  it('renders both charts', async () => {
    renderAt(<DashboardScreen />, { path: '/admin/dashboard', route: '/admin/dashboard' })
    expect(await screen.findByText('Businesses by status')).toBeInTheDocument()
    expect(screen.getByText('Subscription health')).toBeInTheDocument()
  })
})

import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { ThemeProvider } from '../../app/theme/theme-provider'
import {
  SettingsBillingScreen,
  SettingsPayoutsScreen,
  SettingsProfileScreen,
  SettingsRolesScreen,
  SettingsSecurityScreen,
  SettingsStaffScreen,
  SettingsTaxesScreen,
} from './settings-screens'

function renderAt(ui: React.ReactElement, path: string, routePath = path) {
  return render(
    <QueryProvider>
      <ThemeProvider>
        <ToastProvider>
          <MemoryRouter initialEntries={[path]}>
            <Routes>
              <Route path={routePath} element={ui} />
            </Routes>
          </MemoryRouter>
        </ToastProvider>
      </ThemeProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})

describe('Settings · Profile (mock mode)', () => {
  it('loads the business profile into the form', async () => {
    renderAt(<SettingsProfileScreen />, '/owner/settings')
    expect(await screen.findByText('Business details')).toBeInTheDocument()
    const name = (await screen.findByLabelText('Restaurant name')) as HTMLInputElement
    expect(name.value.length).toBeGreaterThan(0)
    expect(screen.getByRole('tab', { name: 'Profile' })).toBeInTheDocument()
  })
})

describe('Settings · Taxes (mock mode)', () => {
  it('lists tax rules and the server example', async () => {
    renderAt(<SettingsTaxesScreen />, '/owner/settings/taxes')
    expect(await screen.findByRole('table', { name: 'Taxes and charges' })).toBeInTheDocument()
    expect(await screen.findByText('VAT')).toBeInTheDocument()
    expect(await screen.findByText(/^Example: a ₦5,000 dish/)).toBeInTheDocument()
  })

  it('opens the new-tax drawer', async () => {
    renderAt(<SettingsTaxesScreen />, '/owner/settings/taxes')
    await userEvent.click(await screen.findByRole('button', { name: /New tax/ }))
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText('How it is charged')).toBeInTheDocument()
    expect(within(dialog).getByLabelText('Tax name')).toBeInTheDocument()
  })
})

describe('Settings · Staff & Roles (mock mode)', () => {
  it('lists the staff roster', async () => {
    renderAt(<SettingsStaffScreen />, '/owner/settings/staff')
    expect(await screen.findByRole('table', { name: 'Staff' })).toBeInTheDocument()
    expect(await screen.findByText('Chidinma Okonkwo')).toBeInTheDocument()
  })

  it('lists roles with a create-role action', async () => {
    renderAt(<SettingsRolesScreen />, '/owner/settings/roles')
    expect(await screen.findByText('Create a custom role')).toBeInTheDocument()
    expect(await screen.findByText('Waiter')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Create role' })).toBeInTheDocument()
  })
})

describe('Settings · Billing (mock mode)', () => {
  it('shows the current plan and billing history', async () => {
    renderAt(<SettingsBillingScreen />, '/owner/settings/billing')
    expect(await screen.findByRole('heading', { name: /plan$/ })).toBeInTheDocument()
    expect(await screen.findByText('Billing history')).toBeInTheDocument()
    expect(screen.getByText('Payment method')).toBeInTheDocument()
  })
})

describe('Settings · Security (mock mode) — D-05', () => {
  it('shows the amber "two-step verification is off" banner only while 2FA is off', async () => {
    const user = userEvent.setup()
    renderAt(<SettingsSecurityScreen />, '/owner/settings/security')
    // The mock account starts with 2FA ON → no banner.
    // Wait for the 2FA status to load ("Turned on") before reading the banner / clicking.
    await screen.findByText(/Turned on/)
    const toggle = await screen.findByRole('switch', { name: 'Authenticator app' })
    expect(screen.queryByText(/Two-step verification is off/)).not.toBeInTheDocument()
    await user.click(toggle)
    expect(await screen.findByText(/Two-step verification is off/, undefined, { timeout: 4000 })).toBeInTheDocument()
  })
})

describe('Settings · Payouts (mock mode) — auto-payout scheme', () => {
  it('saving the schedule asks for the payout PIN, then persists it on the scheme', async () => {
    const user = userEvent.setup()
    renderAt(<SettingsPayoutsScreen />, '/owner/settings/payouts')
    const schedule = await screen.findByRole('combobox', { name: 'Payout schedule' })
    await user.selectOptions(schedule, 'weekdays')
    // The route is PIN-guarded: the prompt opens before anything is saved.
    expect(await screen.findByText('Change payout schedule', undefined, { timeout: 4000 })).toBeInTheDocument()
    await user.click(screen.getByLabelText('Digit 1 of 4'))
    await user.paste('4821')
    await user.click(await screen.findByRole('button', { name: /confirm|continue|verify/i }))
    expect(await screen.findByText('Payout settings saved', undefined, { timeout: 4000 })).toBeInTheDocument()
    expect((await screen.findByRole('combobox', { name: 'Payout schedule' }))).toHaveValue('weekdays')
  })
})

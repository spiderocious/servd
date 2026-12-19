import { expect, test } from '@playwright/test'

/**
 * Owner Settings cluster, end-to-end in mock mode. Settings fixture state (profile, prefs, taxes,
 * roles, staff, billing) persists in-module across tests, so mutating specs run in a serial block.
 */

test.describe('Owner · Settings (reads)', () => {
  test('Profile tab shows the business details and the tab bar', async ({ page }) => {
    await page.goto('/owner/settings')
    await expect(page.getByRole('main').getByRole('heading', { name: 'Settings', level: 1 })).toBeVisible()
    await expect(page.getByRole('tab', { name: 'Profile' })).toBeVisible()
    await expect(page.getByText('Business details')).toBeVisible()
    await expect(page.getByLabel('Restaurant name')).toHaveValue(/.+/)
  })

  test('Preferences tab shows appearance and toggle cards', async ({ page }) => {
    await page.goto('/owner/settings/preferences')
    await expect(page.getByText('Appearance')).toBeVisible()
    await expect(page.getByRole('radio', { name: 'Light mode' })).toBeVisible()
    await expect(page.getByText('Play a sound for new orders')).toBeVisible()
  })

  test('Taxes tab lists rules and the example line', async ({ page }) => {
    await page.goto('/owner/settings/taxes')
    await expect(page.getByRole('table', { name: 'Taxes and charges' })).toBeVisible()
    await expect(page.getByText('VAT', { exact: true })).toBeVisible()
    await expect(page.getByText(/^Example: a ₦5,000 dish/)).toBeVisible()
  })

  test('Billing tab shows the plan and billing history', async ({ page }) => {
    await page.goto('/owner/settings/billing')
    await expect(page.getByRole('heading', { name: /plan$/ })).toBeVisible()
    await expect(page.getByText('Billing history')).toBeVisible()
    await expect(page.getByText('Payment method')).toBeVisible()
  })

  test('Staff tab lists the roster', async ({ page }) => {
    await page.goto('/owner/settings/staff')
    await expect(page.getByRole('table', { name: 'Staff' })).toBeVisible()
    await expect(page.getByText('Chidinma Okonkwo')).toBeVisible()
  })

  test('Roles tab lists roles and opens a role detail', async ({ page }) => {
    await page.goto('/owner/settings/roles')
    await expect(page.getByText('Create a custom role')).toBeVisible()
    await page.getByRole('button', { name: /Waiter/ }).click()
    await expect(page.getByRole('heading', { name: 'Waiter', level: 1 })).toBeVisible()
    await expect(page.getByText('What they can do')).toBeVisible()
  })

  test('Security tab shows the password form and devices', async ({ page }) => {
    await page.goto('/owner/settings/security')
    await expect(page.getByText('Two-step verification')).toBeVisible()
    await expect(page.getByText('Signed-in devices')).toBeVisible()
    await expect(page.getByLabel('Current password')).toBeVisible()
  })

  test('Audit tab filters events', async ({ page }) => {
    await page.goto('/owner/settings/audit-log')
    await expect(page.getByRole('table', { name: 'Audit log' })).toBeVisible()
    await page.getByLabel('Action').selectOption('Payout sent')
    await expect(page.getByText('₦742,180 to GTBank •• 4417')).toBeVisible()
  })

  test('Change plan screen lists plans', async ({ page }) => {
    await page.goto('/owner/settings/billing/plan')
    await expect(page.getByRole('heading', { name: 'Change your plan' })).toBeVisible()
    await expect(page.getByText('Starter')).toBeVisible()
    await expect(page.getByText('Business')).toBeVisible()
  })
})

test.describe.serial('Owner · Settings (writes)', () => {
  test('saves a profile change', async ({ page }) => {
    await page.goto('/owner/settings')
    const name = page.getByLabel('Restaurant name')
    await name.fill('Peppersoup Villa')
    await page.getByRole('button', { name: 'Save changes' }).click()
    await expect(page.getByText('Profile saved')).toBeVisible()
  })

  test('creates a new tax via the drawer', async ({ page }) => {
    await page.goto('/owner/settings/taxes')
    await page.getByRole('button', { name: /New tax/ }).click()
    const dialog = page.getByRole('dialog')
    await dialog.getByLabel('Tax name').fill('City levy')
    await dialog.getByLabel('Rate').fill('2')
    await dialog.getByRole('button', { name: 'Create tax' }).click()
    await expect(page.getByText('City levy created')).toBeVisible()
    await expect(page.getByRole('table', { name: 'Taxes and charges' }).getByText('City levy').first()).toBeVisible()
  })

  test('creates a custom role in the editor', async ({ page }) => {
    await page.goto('/owner/settings/roles')
    await page.getByRole('button', { name: 'Create role' }).click()
    await expect(page.getByRole('heading', { name: 'Create a role' })).toBeVisible()
    await page.getByLabel('Role name').fill('Bartender')
    // Toggle a permission via its visually-hidden checkbox (force past the sr-only input).
    await page.getByRole('checkbox', { name: 'Take orders' }).check({ force: true })
    await page.getByRole('button', { name: 'Create role', exact: true }).click()
    await expect(page.getByText('Bartender created')).toBeVisible()
  })

  test('invites a staff member', async ({ page }) => {
    await page.goto('/owner/settings/staff/invite')
    await expect(page.getByRole('heading', { name: 'Invite staff member' })).toBeVisible()
    await page.getByLabel('First name').fill('Ngozi')
    await page.getByLabel('Email address').fill('ngozi@your-restaurant.ng')
    await page.getByRole('button', { name: 'Send invite' }).click()
    await expect(page.getByText(/Invite sent to Ngozi/)).toBeVisible()
    await expect(page.getByRole('table', { name: 'Staff' }).getByText('Ngozi').first()).toBeVisible()
  })

  test('cancels then keeps the plan from the billing tab', async ({ page }) => {
    await page.goto('/owner/settings/billing')
    await page.getByRole('button', { name: 'Cancel plan' }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByText(/Cancel your .* plan\?/)).toBeVisible()
    await dialog.getByRole('button', { name: 'Keep my plan' }).click()
    await expect(dialog).toBeHidden()
  })
})

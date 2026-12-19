import { expect, test } from '@playwright/test'

/**
 * Owner Finance cluster, end-to-end in mock mode. Finance state (refunds, approvals, new accounts)
 * persists in-module across tests, so the mutating tests run last via describe.serial.
 */
test.describe.serial('Owner · Finance', () => {
  test('Sales shows KPIs, payment mix, and the archive', async ({ page }) => {
    await page.goto('/owner/payouts')
    await expect(page.getByRole('main').getByRole('heading', { name: 'Finance', level: 1 })).toBeVisible()
    await expect(page.getByText('Total sales')).toBeVisible()
    await expect(page.getByText('How guests paid')).toBeVisible()
    await expect(page.getByRole('table', { name: 'Sales history' })).toBeVisible()
  })

  test('a sale row opens the detail drawer', async ({ page }) => {
    await page.goto('/owner/payouts')
    await page.getByText('#SV-2486').click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByText('Net received')).toBeVisible()
    await expect(dialog.getByText('Subtotal')).toBeVisible()
  })

  test('Payout requests shows the balance and deep-links the drawer', async ({ page }) => {
    await page.goto('/owner/payouts/requests')
    await expect(page.getByText('Available balance').first()).toBeVisible()
    await page.getByRole('table', { name: 'Payout requests' }).getByText('₦15,000.00').first().click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByText('Amount')).toBeVisible()
    await expect(dialog.getByRole('button', { name: 'Approve' })).toBeVisible()
  })

  test('Payout accounts resolves a new account in the add modal', async ({ page }) => {
    await page.goto('/owner/payouts/accounts')
    await expect(page.getByText('••••4417')).toBeVisible()
    await page.getByRole('button', { name: /Add account/ }).click()
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('textbox', { name: /Account number/ }).fill('0123456789')
    await expect(dialog.getByText('Your Restaurant Ltd')).toBeVisible()
    await expect(dialog.getByRole('button', { name: 'Add account' })).toBeEnabled()
  })
})

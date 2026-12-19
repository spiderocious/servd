import { expect, test } from '@playwright/test'

/**
 * Owner Orders board, end-to-end in a real browser against the dev server in MOCK mode.
 *
 * The mock keeps order state in-module, so an action in one test persists for the next. Each test
 * reloads the page and asserts against a distinct order, and the state-changing test runs last.
 */
test.describe.serial('Owner · Orders', () => {
  test('shows the stage tabs and incoming orders', async ({ page }) => {
    await page.goto('/owner/orders')
    await expect(page.getByRole('main').getByRole('heading', { name: 'Orders' })).toBeVisible()
    await expect(page.getByRole('tab', { name: /Incoming/ })).toBeVisible()
    await expect(page.getByText('SV-2491')).toBeVisible()
  })

  test('the Preparing tab shows an over-time order', async ({ page }) => {
    await page.goto('/owner/orders')
    await page.getByRole('tab', { name: /Preparing/ }).click()
    await expect(page.getByText('SV-2489')).toBeVisible()
    await expect(page.getByRole('alert')).toBeVisible()
  })

  test('View order opens the detail modal', async ({ page }) => {
    await page.goto('/owner/orders')
    await page.getByRole('button', { name: 'View order' }).first().click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByText('Total')).toBeVisible()
  })

  test('Start preparing moves an order off the Incoming tab', async ({ page }) => {
    await page.goto('/owner/orders')
    await expect(page.getByRole('tab', { name: 'Incoming 2' })).toBeVisible()
    await page.getByRole('button', { name: 'Start preparing' }).first().click()
    await expect(page.getByRole('tab', { name: 'Incoming 1' })).toBeVisible()
  })
})

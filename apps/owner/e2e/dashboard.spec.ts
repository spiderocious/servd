import { expect, test } from '@playwright/test'

/** Owner dashboard, end-to-end in a real browser against the dev server in MOCK mode. */
test.describe('Owner · Dashboard', () => {
  test('renders the welcome header, KPIs and sales chart', async ({ page }) => {
    await page.goto('/owner/dashboard')
    await expect(page.getByRole('main').getByRole('heading', { name: /Welcome back/ })).toBeVisible()
    await expect(page.getByText('Gross sales', { exact: true })).toBeVisible()
    await expect(page.getByText('Orders', { exact: true }).first()).toBeVisible()
    await expect(page.getByText('Paid orders')).toBeVisible()
    // Figma rebuild: the dashboard chart is the weekly gross chart with a busiest-day caption.
    await expect(page.getByText('Gross sales this week')).toBeVisible()
  })

  test('offers a download-sales-report action in the header', async ({ page }) => {
    await page.goto('/owner/dashboard')
    // Figma rebuild dropped the AI-Snap promo banner; the header CTA is "Download sales report".
    await expect(page.getByRole('button', { name: /Download sales report/ })).toBeVisible()
  })

  test('changes the date range', async ({ page }) => {
    await page.goto('/owner/dashboard')
    await page.getByRole('button', { name: /Last 7 days/ }).click()
    await page.getByRole('menuitemradio', { name: /Last 30 days/ }).click()
    await expect(page.getByRole('button', { name: /Last 30 days/ })).toBeVisible()
  })
})

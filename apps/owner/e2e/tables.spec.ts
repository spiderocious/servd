import { expect, test } from '@playwright/test'

/** Owner Tables & QR, end-to-end in a real browser against the dev server in MOCK mode. */
test.describe('Owner · Tables & QR', () => {
  test('lists the seeded tables', async ({ page }) => {
    await page.goto('/owner/tables')
    await expect(page.getByRole('main').getByRole('heading', { name: /Tables/ })).toBeVisible()
    await expect(page.getByText('Table 1')).toBeVisible()
    await expect(page.getByText('Takeaway counter')).toBeVisible()
  })

  test('filters tables by search', async ({ page }) => {
    await page.goto('/owner/tables')
    await expect(page.getByText('Table 1')).toBeVisible()
    await page.getByRole('textbox', { name: /Search tables/ }).fill('takeaway')
    await expect(page.getByText('Takeaway counter')).toBeVisible()
    await expect(page.getByText('Table 1')).toHaveCount(0)
  })

  test('opens the View-QR drawer from the row "View QR" link', async ({ page }) => {
    await page.goto('/owner/tables')
    await expect(page.getByText('Table 1')).toBeVisible()
    // Figma rebuild added a per-row "View QR" link (the primary action) alongside the ⋮ menu.
    await page.getByRole('button', { name: 'View QR' }).first().click()
    await expect(page.getByText('Guest link')).toBeVisible()
  })

  test('opens the New-table drawer', async ({ page }) => {
    await page.goto('/owner/tables')
    await page.getByRole('button', { name: /New table/ }).click()
    await expect(page.getByRole('textbox', { name: /Table name/ })).toBeVisible()
  })
})

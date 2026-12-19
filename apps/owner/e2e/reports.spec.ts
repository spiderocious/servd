import { expect, test } from '@playwright/test'

/** Owner Reports cluster, end-to-end in a real browser against the dev server in MOCK mode. */
test.describe('Owner · Reports', () => {
  test('summary shows KPIs and the section tabs navigate', async ({ page }) => {
    await page.goto('/owner/reports')
    await expect(page.getByRole('main').getByRole('heading', { name: 'Report summary' })).toBeVisible()
    await expect(page.getByText('What guests paid')).toBeVisible()
    await expect(page.getByRole('table', { name: 'Top sellers' })).toBeVisible()

    // Tab navigation lands on each report.
    const tabs = page.getByRole('tablist', { name: 'Reports' })
    await tabs.getByRole('tab', { name: 'Sales report' }).click()
    await expect(page.getByRole('main').getByRole('heading', { name: 'Sales report' })).toBeVisible()
  })

  test('by-order filters by search', async ({ page }) => {
    await page.goto('/owner/reports/orders')
    await expect(page.getByText('#SV-2481')).toBeVisible()
    await page.getByRole('textbox', { name: /Search order or table/ }).fill('SV-2468')
    await expect(page.getByText('#SV-2468', { exact: true })).toBeVisible()
    await expect(page.getByText('#SV-2481')).toHaveCount(0)
  })

  test('payments shows method share cards', async ({ page }) => {
    await page.goto('/owner/reports/payments')
    await expect(page.getByRole('main').getByRole('heading', { name: 'Sales by payment method' })).toBeVisible()
    await expect(page.getByText('Bank transfer')).toBeVisible()
    await expect(page.getByRole('meter').first()).toBeVisible()
  })

  test('waiter-calls opens a request drawer', async ({ page }) => {
    await page.goto('/owner/reports/waiter-calls')
    await expect(page.getByText('Ngozi Okafor')).toBeVisible()
    await page.getByText('Table 9 · Terrace').click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByText('Response time')).toBeVisible()
    await expect(dialog.getByText('Mark as done')).toBeVisible()
  })
})

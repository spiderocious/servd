import { expect, test } from '@playwright/test'

/** Owner Menus list, end-to-end in a real browser against the dev server in MOCK mode. */
test.describe('Owner · Menus list', () => {
  test('lists the seeded menu groups', async ({ page }) => {
    await page.goto('/owner/menu')
    // Two "Menus" headings exist (top-bar title + page h1); scope to the page content.
    await expect(page.getByRole('main').getByRole('heading', { name: 'Menus' })).toBeVisible()
    await expect(page.getByText('Lunch menu')).toBeVisible()
    await expect(page.getByText('Dinner menu')).toBeVisible()
    await expect(page.getByText('Weekend specials')).toBeVisible()
  })

  test('filters groups by search', async ({ page }) => {
    await page.goto('/owner/menu')
    await expect(page.getByText('Lunch menu')).toBeVisible()
    await page.getByRole('textbox', { name: /Search menu groups/ }).fill('dinner')
    await expect(page.getByText('Dinner menu')).toBeVisible()
    await expect(page.getByText('Lunch menu')).toHaveCount(0)
  })

  test('opening a group navigates to its detail', async ({ page }) => {
    await page.goto('/owner/menu')
    await page.getByText('Lunch menu').click()
    await expect(page).toHaveURL(/\/owner\/menu\/mg_lunch_0001/)
    await expect(page.getByRole('heading', { name: 'Lunch menu' })).toBeVisible()
  })

  test('toggles a group live state', async ({ page }) => {
    await page.goto('/owner/menu')
    const sw = page.getByRole('switch', { name: /Unpublish Lunch menu/ })
    await expect(sw).toBeChecked()
    await sw.click()
    await expect(page.getByRole('switch', { name: /Publish Lunch menu/ })).not.toBeChecked()
  })
})

import { expect, test } from '@playwright/test'

/**
 * Owner menu-group screen, end-to-end in a real browser against the Vite dev server in MOCK mode.
 * Exercises the shell + the ported screen + the mock data layer with no backend.
 */

test.describe('Owner · Menu group', () => {
  test('shell renders with the sidebar nav and top bar', async ({ page }) => {
    await page.goto('/owner/dashboard')
    // Primary sidebar (an <aside> → complementary role, labelled "Primary") with the owner sections.
    const nav = page.getByRole('complementary', { name: 'Primary' })
    await expect(nav.getByRole('link', { name: 'Home' })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Menus' })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Orders' })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Settings' })).toBeVisible()
    // Top bar: title + account/search/theme controls.
    const topBar = page.getByRole('banner')
    await expect(topBar.getByRole('heading', { name: 'Home' })).toBeVisible()
    await expect(topBar.getByRole('button', { name: 'Search' })).toBeVisible()
    await expect(topBar.getByRole('button', { name: 'Account' })).toBeVisible()
  })

  test('loads the Lunch menu group with its dishes', async ({ page }) => {
    await page.goto('/owner/menu/mg_lunch_0001')

    await expect(page.getByRole('heading', { name: 'Lunch menu' })).toBeVisible()
    await expect(page.getByText('Live')).toBeVisible()

    // Dishes from the fixtures render in the All-items table.
    await expect(page.getByText('Catfish peppersoup')).toBeVisible()
    await expect(page.getByText('Beef suya')).toBeVisible()
    // The variation-priced dish shows "Has variations".
    await expect(page.getByText('Has variations').first()).toBeVisible()
  })

  test('switches to the Categories tab and shows the backend-limitation banner', async ({ page }) => {
    await page.goto('/owner/menu/mg_lunch_0001')
    await page.getByRole('tab', { name: /Categories/ }).click()

    await expect(page.getByText('Peppersoups')).toBeVisible()
    await expect(page.getByText(/Renaming, hiding and reordering/)).toBeVisible()
  })

  test('switches to Add-ons and shows the inert empty state', async ({ page }) => {
    await page.goto('/owner/menu/mg_lunch_0001')
    await page.getByRole('tab', { name: /Add-ons/ }).click()

    await expect(page.getByText(/Add-ons aren.t available yet/)).toBeVisible()
  })

  test('toggles a dish to Sold out via the row menu (optimistic)', async ({ page }) => {
    await page.goto('/owner/menu/mg_lunch_0001')
    await expect(page.getByText('Catfish peppersoup')).toBeVisible()

    // Open the first row's ⋮ actions menu.
    const trigger = page.getByRole('button', { name: /Row actions/i }).first()
    await trigger.click()
    await page.getByRole('menuitem', { name: /Mark as sold out/i }).click()

    // A "Sold out" badge appears (the fixtures already have some; at least one is present).
    await expect(page.getByText('Sold out').first()).toBeVisible()
  })

  test('not-found group shows the not-found message', async ({ page }) => {
    await page.goto('/owner/menu/mg_missing_123')
    await expect(page.getByText(/couldn.t be found/i)).toBeVisible()
  })
})

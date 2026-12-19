import { defineConfig, devices } from '@playwright/test'

/**
 * E2E + in-browser verification for the owner app. Runs against the Vite dev server in MOCK mode
 * (`VITE_USE_MOCK=true`), so flows exercise the real screens + the mock data layer end-to-end in a
 * real browser without a backend. `reuseExistingServer` lets a dev server already on :5174 be used.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:5174',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'vite --port 5174',
    url: 'http://localhost:5174',
    cwd: '.',
    reuseExistingServer: !process.env['CI'],
    timeout: 120_000,
    env: { VITE_USE_MOCK: 'true' },
  },
})

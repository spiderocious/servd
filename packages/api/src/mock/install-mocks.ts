import { ENV } from '../config/env'

let installed = false

/**
 * Loads and registers all mock fixtures, once, when `ENV.USE_MOCK` is on. Call at app startup
 * (before the first query runs) — e.g. in the app root, `if (ENV.USE_MOCK) await installMocks()`.
 * A no-op (and the fixtures are never imported) when mock mode is off, so the fixture JSON is not
 * bundled into the live build. Safe to call more than once.
 */
export async function installMocks(): Promise<void> {
  if (installed || !ENV.USE_MOCK) return
  installed = true
  await import('./fixtures/index')
}

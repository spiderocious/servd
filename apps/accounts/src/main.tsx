import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ENV, installMocks } from '@servd/api'
import '@servd/ui/tokens/theme.css'
import { App } from './app'

/**
 * Accounts bootstrap.
 *
 * Deliberately does NOT call `seedMockSession` — accounts is the app that CREATES real sessions
 * (login/signup → `authorize`/`signup` → tokens). Faking a logged-in session here would defeat its
 * only purpose and re-introduce the very gap this sprint exists to close. `installMocks` is still
 * honored so the OTP endpoints can be exercised against fixtures in mock mode, but no principal is
 * ever seeded.
 */
async function bootstrap() {
  if (ENV.USE_MOCK) {
    await installMocks()
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void bootstrap()

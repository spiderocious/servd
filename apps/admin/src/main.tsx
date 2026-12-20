import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ENV, installMocks, tokenStore } from '@servd/api'
import '@servd/ui/tokens/theme.css'
import { App } from './app'
import { fakeAdminToken, installAdminMocks, MOCK_ADMIN_EMAIL } from './api/mocks'

/** Install mock fixtures (no-op unless VITE_USE_MOCK is on) before the first render, so the opening
 * queries already resolve against the mock registry. The admin app registers its own `/admin/*`
 * fixtures (installAdminMocks) in addition to any shared ones. */
async function bootstrap() {
  if (ENV.USE_MOCK) {
    await installMocks()
    installAdminMocks()
    // Seed an aud:admin session so the guard passes in mock-mode dev (mirrors the test harness and
    // the other apps' seedMockSession). Admin is a SEPARATE realm — its own token slot + localStorage
    // key, no refresh — so it seeds with admin's OWN fakeAdminToken, not @servd/api's seedMockSession.
    // The AdminAuthProvider's boot restore reads this key, validates aud:admin, then fetches /admin/me.
    const token = fakeAdminToken(MOCK_ADMIN_EMAIL)
    localStorage.setItem('servd.adminToken', token)
    tokenStore.setAdminToken(token)
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void bootstrap()

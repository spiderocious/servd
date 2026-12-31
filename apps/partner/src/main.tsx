import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ENV, installMocks, tokenStore } from '@servd/api'
import '@servd/ui/tokens/theme.css'
import { App } from './app'

/** In mock mode, install fixtures and seed a signed-in partner session so the dashboard renders
 * without a backend (mirrors the owner app's seedMockSession). No-op in a live build. */
async function bootstrap() {
  if (ENV.USE_MOCK) {
    await installMocks()
    const token = 'mock-partner-token'
    localStorage.setItem('servd.partnerToken', token)
    tokenStore.setPartnerToken(token)
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void bootstrap()

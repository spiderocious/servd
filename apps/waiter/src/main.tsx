import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ENV, installMocks, seedMockSession } from '@servd/api'
import '@servd/ui/tokens/theme.css'
import { App } from './app'

/** Install mock fixtures (no-op unless VITE_USE_MOCK is on) before the first render, so the opening
 * queries already resolve against the mock registry. In mock mode also seed a signed-in staff
 * session so the auth guard passes and the app is browsable (no-op when mock is off). */
async function bootstrap() {
  if (ENV.USE_MOCK) {
    await installMocks()
    seedMockSession('staff')
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void bootstrap()

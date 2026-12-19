import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ENV, installMocks } from '@servd/api'
import '@servd/ui/tokens/theme.css'
import { App } from './app'
import { installAdminMocks } from './api/mocks'

/** Install mock fixtures (no-op unless VITE_USE_MOCK is on) before the first render, so the opening
 * queries already resolve against the mock registry. The admin app registers its own `/admin/*`
 * fixtures (installAdminMocks) in addition to any shared ones. */
async function bootstrap() {
  if (ENV.USE_MOCK) {
    await installMocks()
    installAdminMocks()
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void bootstrap()

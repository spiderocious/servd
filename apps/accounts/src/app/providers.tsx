import type { ReactNode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { QueryProvider } from '@servd/api'
import { OverlayHost, ToastProvider } from '@servd/ui'
import { ThemeProvider } from './theme/theme-provider'

/**
 * The accounts app's provider stack. Order matters outer→inner:
 * ThemeProvider → BrowserRouter → QueryProvider → ToastProvider → children + OverlayHost.
 *
 * NOTE: no `AuthProvider` — unlike the role apps, accounts never restores or holds a session. It
 * authenticates the user, mints a one-time handoff code, and hard-redirects to the target app, which
 * exchanges the code and owns the resulting session. So there is no authed surface to guard here.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <QueryProvider>
          <ToastProvider>
            {children}
            <OverlayHost />
          </ToastProvider>
        </QueryProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}

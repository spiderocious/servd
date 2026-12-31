import type { ReactNode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, QueryProvider } from '@servd/api'
import { AppAccess } from './app-access'
import { OverlayHost, ToastProvider } from '@servd/ui'
import { ThemeProvider } from './theme/theme-provider'

/**
 * The waiter app's provider stack (same shape as owner/kitchen). Order matters outer→inner:
 * ThemeProvider → BrowserRouter → QueryProvider → AuthProvider → ToastProvider → children + OverlayHost.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <QueryProvider>
          <AuthProvider>
            <AppAccess>
              <ToastProvider>
                {children}
                <OverlayHost />
              </ToastProvider>

            </AppAccess>
          </AuthProvider>
        </QueryProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}

import type { ReactNode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { QueryProvider } from '@servd/api'
import { OverlayHost, ToastProvider } from '@servd/ui'
import { ThemeProvider } from './theme/theme-provider'

/**
 * The guest app's provider stack. The guest is UNAUTHENTICATED (no AuthProvider): every guest
 * request uses `skipAuth`, and the table token in the URL is the only credential. Order:
 * ThemeProvider → BrowserRouter → QueryProvider → ToastProvider → children + OverlayHost.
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

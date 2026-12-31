import type { ReactNode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { QueryProvider } from '@servd/api'
import { OverlayHost, ToastProvider } from '@servd/ui'
import { ThemeProvider } from './theme/theme-provider'
import { AdminAuthProvider } from './admin-auth'
import { AdminAccess } from './admin-access'

/**
 * The admin app's provider stack, composed once at the root (outer→inner):
 * - `ThemeProvider` — sets `data-theme` on <html>; no deps, outermost.
 * - `BrowserRouter` — routing context for guards/links/useNavigate.
 * - `QueryProvider` — one react-query client for all feature `api/` hooks.
 * - `AdminAuthProvider` — the aud:admin session (restores from a persisted admin token); may call the
 *   API, so inside QueryProvider.
 * - `ToastProvider` — transient toasts (`useToast`), near the root so any screen can toast.
 * - `OverlayHost` — the single imperative-overlay host, mounted once so `Overlay.confirm()/open()`
 *   work anywhere. A sibling after `children` so overlays layer above the app.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <QueryProvider>
          <AdminAuthProvider>
            <AdminAccess>
              <ToastProvider>
                {children}
                <OverlayHost />
              </ToastProvider>
            </AdminAccess>
          </AdminAuthProvider>
        </QueryProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}

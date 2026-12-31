import type { ReactNode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, QueryProvider } from '@servd/api'
import { OverlayHost, ToastProvider } from '@servd/ui'
import { ThemeProvider } from './theme/theme-provider'
import { OwnerExportJobs } from './exports/owner-export-jobs'
import { OwnerAccess } from './access/owner-access'

/**
 * The owner app's provider stack, composed once at the root. Order matters outer→inner:
 * - `ThemeProvider` — sets `data-theme` on <html>; no deps, outermost.
 * - `BrowserRouter` — routing context for everything below (guards, links, useNavigate).
 * - `QueryProvider` — one react-query client for all feature `api/` hooks.
 * - `AuthProvider` — session (restores from the refresh token); may call the API, so inside QueryProvider.
 * - `OwnerAccess` — Cosmos: what the signed-in person holds, read by every guard/nav/button below.
 * - `ToastProvider` — transient toasts (`useToast`), mounted near the root so any screen can toast.
 * - `OwnerExportJobs` — export-job tracking (persisted + polled) with ready/failed toasts; inside
 *   ToastProvider (toasts) + AuthProvider (per-user storage) + QueryProvider (polling).
 * - `OverlayHost` — the single imperative-overlay host (RFC #4), mounted once per app so
 *   `Overlay.confirm()/open()/sheet()` work from anywhere. Rendered as a sibling after `children` so
 *   overlays layer above the app.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <QueryProvider>
          <AuthProvider>
            <OwnerAccess>
              <ToastProvider>
                <OwnerExportJobs>
                  {children}
                  <OverlayHost />
                </OwnerExportJobs>
              </ToastProvider>
            </OwnerAccess>
          </AuthProvider>
        </QueryProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}

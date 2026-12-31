import { BrowserRouter } from 'react-router-dom'
import { QueryProvider } from '@servd/api'
import { ErrorBoundary, OverlayHost, ToastProvider } from '@servd/ui'
import { PartnerAuthProvider } from './app/partner-auth'
import { PartnerRouter } from './app/router'

/**
 * The referral-partner app (partners.getservd.io) root. A separate aud:partner realm: partners sign
 * up, log in (email → OTP), and see their referrals dashboard + payouts; they never see a restaurant
 * dashboard. Sprint 019 F2.
 */
export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <QueryProvider>
          <PartnerAuthProvider>
            <ToastProvider>
              <PartnerRouter />
              <OverlayHost />
            </ToastProvider>
          </PartnerAuthProvider>
        </QueryProvider>
      </BrowserRouter>
    </ErrorBoundary>
  )
}

import { useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { apiClient, EP } from '@servd/api'

/**
 * @figma-screen Guest · QR landing (token resolver)
 * @figma-status no-design (infrastructure redirect; renders no UI)
 * @route /t/:token
 *
 * Resolves the owner's table QR link (`<GUEST_BASE_URL>/t/<token>`) into the real customer menu route
 * carrying the same token, and fires the scan beacon (POST /t/:token/scan, best-effort) so the owner's
 * "scans today" count is accurate. A guest is never blocked from ordering by the beacon failing.
 * Ported verbatim from the old frontend `qr-landing-screen.tsx`.
 */
export function QrLandingScreen() {
  const { token } = useParams<{ token: string }>()

  useEffect(() => {
    if (!token) return
    apiClient.post(EP.TABLE_SCAN(token), {}, { skipAuth: true }).catch(() => {
      // best-effort; a guest should never be blocked from ordering by this failing
    })
  }, [token])

  if (!token) return <Navigate to={ROUTES.ROOT.absPath} replace />
  return <Navigate to={ROUTES.CUSTOMER.MENU.absPath.replace(':tableToken', token)} replace />
}

import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { ErrorPage } from '@servd/ui'
import { openContactSupport } from './contact-support'

const R = ROUTES.ADMIN

/** Catch-all route: a wrong or stale link lands on the 404 page (Figma 6122:19708) instead of a silent redirect. */
export function NotFoundScreen() {
  const navigate = useNavigate()
  return (
    <ErrorPage
      variant="not-found"
      onPrimary={() => navigate(R.DASHBOARD.absPath, { replace: true })}
      onSecondary={() => openContactSupport('Error 404')}
    />
  )
}

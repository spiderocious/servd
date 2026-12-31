import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useAccess, useCanAny } from '@servd/cosmos'
import type { PermKey } from '@servd/cosmos'
import { AccessDenied } from '@servd/ui'
import { openContactSupport } from '../contact-support'

function Denied({ what, code }: { what?: string; code: string }) {
  const navigate = useNavigate()
  return (
    <AccessDenied
      what={what}
      code={code}
      onHome={() => navigate(ROUTES.OWNER.DASHBOARD.absPath, { replace: true })}
      onContactSupport={() => openContactSupport(`Access ${code}`)}
    />
  )
}

/**
 * Route guard: the screen renders only if the person may view it. Otherwise they see a plain
 * "you don't have access" panel inside the shell, with the permission's own code (so support can tell
 * exactly what was missing) — never a blank screen or a failed request.
 */
export function RequirePermission({ perm, what, children }: { perm: PermKey; what?: string; children: ReactNode }) {
  const a = useAccess(perm)
  if (a.allowed) return <>{children}</>
  return <Denied what={what} code={a.code} />
}

/** Same, for a screen served by several permissions (any one is enough). */
export function RequireAnyPermission({ perms, what, children }: { perms: readonly PermKey[]; what?: string; children: ReactNode }) {
  const ok = useCanAny(perms)
  const first = useAccess(perms[0] as PermKey)
  if (ok) return <>{children}</>
  return <Denied what={what} code={first.code} />
}

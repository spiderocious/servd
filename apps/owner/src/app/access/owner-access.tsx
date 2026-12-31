import { useMemo } from 'react'
import type { ReactNode } from 'react'
import { useAuth } from '@servd/api'
import { CosmosProvider } from '@servd/cosmos'

/**
 * Feeds Cosmos what the signed-in person holds. One Owner app for everyone (D22-2): every screen, tab
 * and button below decides for itself whether to appear, from this set. Plan features are passed in once
 * the billing query has them; until then the server still refuses what the plan does not include.
 */
export function OwnerAccess({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const permissions = useMemo(() => user?.permissions ?? [], [user])
  return <CosmosProvider permissions={permissions}>{children}</CosmosProvider>
}

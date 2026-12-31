import { useMemo } from 'react'
import type { ReactNode } from 'react'
import { useAuth } from '@servd/api'
import { CosmosProvider } from '@servd/cosmos'

/** Cosmos: what the signed-in person holds, read by this app's guard and any control that needs it. */
export function AppAccess({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const permissions = useMemo(() => user?.permissions ?? [], [user])
  return <CosmosProvider permissions={permissions}>{children}</CosmosProvider>
}

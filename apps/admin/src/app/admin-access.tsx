import type { ReactNode } from 'react'
import { CosmosProvider } from '@servd/cosmos'
import { useAdminAuth } from './admin-auth'

/** Cosmos for the operator realm: the keys the signed-in operator's role holds (edited in Roles). */
export function AdminAccess({ children }: { children: ReactNode }) {
  const { perms } = useAdminAuth()
  return <CosmosProvider permissions={perms}>{children}</CosmosProvider>
}

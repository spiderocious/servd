import { useState } from 'react'
import type { ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createQueryClient } from './query-client'

/**
 * Wraps an app in a single react-query client. Mount once at the app root, inside `<AuthProvider>`
 * is fine either way (they don't depend on each other). Pass a `client` to share one (e.g. tests);
 * otherwise one is created lazily and kept stable across re-renders via `useState`'s initializer
 * (NOT created inline in render, which would throw the cache away every render).
 */
export function QueryProvider({ children, client }: { children: ReactNode; client?: QueryClient }) {
  const [queryClient] = useState(() => client ?? createQueryClient())
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}

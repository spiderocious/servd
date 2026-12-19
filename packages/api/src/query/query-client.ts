import { QueryClient } from '@tanstack/react-query'
import { ApiError } from '@servd/core'

/**
 * The shared QueryClient factory. Each app creates ONE client (at its root) via `createQueryClient()`
 * and hands it to `<QueryProvider>`. Defaults encode the persona's data-layer rules so individual
 * hooks don't repeat them:
 *
 * - **retry**: never retry an unauthorized `ApiError` (the 401→refresh→retry dance already happened
 *   inside apiClient; a surviving 401 means the session is gone — retrying just loops). Otherwise
 *   retry transient failures up to 2×. Mutations never retry by default (they're not idempotent
 *   unless the caller passes an Idempotency-Key).
 * - **staleTime**: a 60s floor so the app doesn't refetch on every mount/focus churn. Per-query
 *   hooks override this by data volatility (persona §11.4): profile 10m, details 5m, lists 2m,
 *   live 0.
 * - **refetchOnWindowFocus off**: the SSE stream + explicit invalidation keep live data fresh;
 *   focus-refetch on top of that is redundant request noise.
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        gcTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          if (error instanceof ApiError && error.isUnauthorized()) return false
          return failureCount < 2
        },
      },
      mutations: {
        retry: false,
      },
    },
  })
}

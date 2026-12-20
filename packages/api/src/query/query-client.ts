import { QueryCache, QueryClient } from '@tanstack/react-query'
import { ApiError, emitToast, resolveError } from '@servd/core'

// Dedup window for the global read-error toast. A CORS/outage failure fires every active query's
// onError at once; without this the user gets a stack of identical toasts. We emit at most one toast
// per distinct message per window.
const TOAST_DEDUP_MS = 4000
const recentToasts = new Map<string, number>()

/**
 * The global read-error surface: a query that fails fires ONE toast so a failure is never silent, even
 * on a screen that forgot its inline error arm (the prod CORS bug: owner blanked with no toast). It is
 * deliberately conservative:
 * - **401 is suppressed** — an unauthorized failure means the session is gone; the app's RequireAuth
 *   redirects to login, so a toast on top is noise (and would fire on every query at once).
 * - **deduped** by message within a short window, so one outage doesn't stack N identical toasts.
 * The toast goes over the framework-free bus (`emitToast`) because this runs outside React.
 */
function reportQueryError(error: unknown): void {
  if (error instanceof ApiError && error.isUnauthorized()) return
  // resolveError only understands ApiError (it reads .code/.severity). A raw network/CORS failure is a
  // plain TypeError — exactly the prod case — so give it an honest generic message instead of crashing.
  const message =
    error instanceof ApiError
      ? resolveError(error).message
      : "Couldn't reach the server. Check your connection and try again."
  const now = Date.now()
  const last = recentToasts.get(message)
  if (last !== undefined && now - last < TOAST_DEDUP_MS) return
  recentToasts.set(message, now)
  // Emit synchronously. The toast store (@servd/core) holds the live queue; `@servd/ui`'s ToastProvider
  // renders it via useSyncExternalStore, which gives a tear-free read even though this onError runs
  // during the query's error-transition render. (An earlier queue-in-provider-useState design tore at
  // boot here — see toast-bus.ts — which is why the queue lives in the external store, not the provider.)
  emitToast(message, 'error')
}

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
    queryCache: new QueryCache({
      onError: reportQueryError,
    }),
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

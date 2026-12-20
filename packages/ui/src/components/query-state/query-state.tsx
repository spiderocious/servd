import type { ReactNode } from 'react'
import { ErrorState } from './error-state'

/**
 * The slice of a react-query `UseQueryResult` that QueryState needs. Typed structurally (not imported
 * from @tanstack/react-query) so @servd/ui takes no react-query dependency — any query result with
 * these fields fits. `status` drives the arm; `refetch` wires Retry; `data` is passed to children.
 */
export interface QueryLike<T> {
  status: 'pending' | 'error' | 'success'
  data: T | undefined
  error: unknown
  refetch: () => void
}

export interface QueryStateProps<T> {
  /** The query result (from a `useQuery` hook). */
  query: QueryLike<T>
  /** Shown while `status === 'pending'` — pass the component's own skeleton variant (e.g. a
   * `<DataTable loading/>` or a stat-row of skeletons) so the page doesn't jump when data arrives. */
  skeleton: ReactNode
  /** Renders the data on success. */
  children: (data: T) => ReactNode
  /** Optional empty arm. When `isEmpty(data)` is true on success, this renders instead of `children`.
   * Omit for object-returning queries that have no empty concept. */
  empty?: ReactNode
  /** Predicate deciding whether successful `data` is "empty". Defaults to an empty array check, which
   * covers the common list case; override for other shapes. Only consulted when `empty` is provided. */
  isEmpty?: (data: T) => boolean
  /** Override the error arm. Defaults to `<ErrorState error onRetry={query.refetch}/>`. */
  error?: (err: unknown, retry: () => void) => ReactNode
}

/** Default empty check: a successful result that is an empty array. */
function defaultIsEmpty(data: unknown): boolean {
  return Array.isArray(data) && data.length === 0
}

/**
 * QueryState — the one wrapper a screen uses so it stops hand-rolling `isLoading ? spinner : data` and
 * never again renders a failure as an empty state. It maps a query's status to the right arm:
 * - **pending** → `skeleton` (shaped like the eventual content — no layout jump);
 * - **error** → `error(err, refetch)`, defaulting to `<ErrorState>` with a working Retry;
 * - **success + empty** (only if `empty` is provided and `isEmpty(data)`) → `empty`;
 * - **success** → `children(data)`.
 *
 * Empty is a first-class, opt-in arm: array-returning queries pass `empty` (+ optional `isEmpty`);
 * object-returning queries omit it and go straight pending→error→data. The global `QueryCache.onError`
 * toast still fires on error as a backstop; this is the in-place affordance.
 */
export function QueryState<T>({
  query,
  skeleton,
  children,
  empty,
  isEmpty = defaultIsEmpty,
  error,
}: Readonly<QueryStateProps<T>>): ReactNode {
  if (query.status === 'pending') return skeleton
  if (query.status === 'error') {
    return error ? error(query.error, query.refetch) : <ErrorState error={query.error} onRetry={query.refetch} />
  }
  // success
  const data = query.data as T
  if (empty !== undefined && isEmpty(data)) return empty
  return children(data)
}

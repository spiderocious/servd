import type { ApiSeverity } from '@servd/core'

/**
 * The mock layer. When `ENV.USE_MOCK` is on, `apiClient` resolves requests from this registry
 * instead of calling `fetch()` — with simulated latency and the exact `ApiEnvelope` semantics the
 * real client has (success resolves `data`; an error fixture throws a real `ApiError`). Every
 * TanStack hook and the SSE client are unchanged; flipping `VITE_USE_MOCK=false` goes live.
 *
 * Fixtures register themselves here (see `mock/fixtures/*`), keyed by `METHOD path`. A path with
 * params is matched by a pattern that turns `:param`-style segments into wildcards, so a single
 * fixture can answer `/owner/menu-groups/:id` for any id. The handler receives the concrete path,
 * the parsed body, and the captured params, and returns either the success `data` payload or a
 * `MockError` to throw.
 */

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

/** An error fixture — shaped to become a real `ApiError` with the right code/severity. */
export interface MockError {
  status: number
  code: string
  message: string
  severity?: ApiSeverity
  fields?: Record<string, string>
}

export interface MockContext {
  /** The concrete request path (after `/api/v1`), e.g. `/owner/menu-groups/abc`. */
  path: string
  /** Params captured from the registered pattern, e.g. `{ id: 'abc' }`. */
  params: Record<string, string>
  /** The parsed request body (already `JSON`-decoded by the caller), if any. */
  body: unknown
  method: HttpMethod
}

/** Return the success `data` payload, or throw via `mockError(...)` for an error fixture. */
export type MockHandler = (ctx: MockContext) => unknown

interface MockRoute {
  method: HttpMethod
  /** Registered path pattern, `:param` segments allowed, e.g. `/owner/menu-groups/:id`. */
  pattern: string
  segments: string[]
  handler: MockHandler
}

/** Thrown by a handler to signal an error fixture; apiClient turns it into an `ApiError`. */
export class MockErrorSignal extends Error {
  readonly error: MockError
  constructor(error: MockError) {
    super(error.message)
    this.name = 'MockErrorSignal'
    this.error = error
  }
}

/** Helper for fixtures: `throw mockError({ status: 404, code: 'SV-...', message: '...' })`. */
export function mockError(error: MockError): never {
  throw new MockErrorSignal(error)
}

const routes: MockRoute[] = []

/** Register one mock route. Called by fixture modules at import time. */
export function registerMock(method: HttpMethod, pattern: string, handler: MockHandler): void {
  routes.push({ method, pattern, segments: pattern.split('/').filter(Boolean), handler })
}

/** Register many at once. */
export function registerMocks(
  entries: Array<{ method: HttpMethod; pattern: string; handler: MockHandler }>,
): void {
  for (const e of entries) registerMock(e.method, e.pattern, e.handler)
}

/** True if any fixture is registered for this method+path (so apiClient knows to use the mock). */
export function hasMock(method: HttpMethod, path: string): boolean {
  return matchRoute(method, path) !== null
}

interface Matched {
  handler: MockHandler
  params: Record<string, string>
}

function matchRoute(method: HttpMethod, path: string): Matched | null {
  const pathOnly = path.split('?')[0] ?? path
  const parts = pathOnly.split('/').filter(Boolean)
  for (const route of routes) {
    if (route.method !== method) continue
    if (route.segments.length !== parts.length) continue
    const params: Record<string, string> = {}
    let ok = true
    for (let i = 0; i < route.segments.length; i += 1) {
      const seg = route.segments[i] as string
      const part = parts[i] as string
      if (seg.startsWith(':')) {
        params[seg.slice(1)] = decodeURIComponent(part)
      } else if (seg !== part) {
        ok = false
        break
      }
    }
    if (ok) return { handler: route.handler, params }
  }
  return null
}

/**
 * Resolve a mocked request. Returns the success `data` (as the generic T). Throws `MockErrorSignal`
 * if the handler signals an error fixture, or if no fixture matches (which apiClient reports as a
 * server-fault so a missing fixture is loud, not a silent `undefined`). Adds a realistic delay.
 */
export async function resolveMock<T>(method: HttpMethod, path: string, body: unknown): Promise<T> {
  await new Promise((r) => setTimeout(r, mockLatencyMs()))
  const matched = matchRoute(method, path)
  if (!matched) {
    throw new MockErrorSignal({
      status: 501,
      code: 'SV-MOCK-ERR-0404',
      message: `No mock fixture for ${method} ${path.split('?')[0]}`,
      severity: 'server-fault',
    })
  }
  return matched.handler({ path, params: matched.params, body, method }) as T
}

/** 150–400ms, so optimistic updates and skeletons are actually exercised in mock mode. */
function mockLatencyMs(): number {
  return 150 + Math.floor(Math.random() * 250)
}

/** Reset the registry (tests). */
export function __clearMocks(): void {
  routes.length = 0
}

// @servd/core — pure TypeScript. No React, no network, no DOM (without a typeof window guard).
// The only package a backend-side tool or SSR context could import.
//
// Foundation ships just the `cn` helper. The data-layer port (sprint 007) adds the framework-free
// pieces of the old frontend `shared/`: money helpers, shared API/auth types, and route helpers.
// Browser-coupled pieces (apiClient, SSE, token-store, EP, auth context, decodeAudience) live in
// `@servd/api`; `useToast` lives in `@servd/ui`.

export { cn } from './cn'
export { scheduleLabel } from './schedule'

// ── Money (ported from frontend/src/shared/utils/money.ts)
export { parseMoneyAmount, formatMoney, formatMoneyWhole } from './money'
export type { Money } from './money'

// ── Routes (ported from frontend/src/shared/constants/routes.ts)
export { ROUTES } from './routes'

// ── API + auth types (ported from frontend/src/shared/types/*)
export type { ApiEnvelope, ApiSeverity } from './types/api-envelope'
export { ApiError } from './types/api-error'
export type { AuthUser, AuthAudience, ChallengeView, AuthTokens, Access, AccessesView } from './types/auth'

// ── Error resolution (ported from frontend/src/shared/api/codes.ts)
export { resolveError } from './codes'
export type { ErrorAction, ResolvedError } from './codes'

// ── Toast bus (framework-free pub/sub so @servd/api can surface a toast without importing @servd/ui)
export { emitToast, dismissToast, subscribeToasts, getToastsSnapshot } from './toast-bus'
export type { ToastTone, ToastEntry } from './toast-bus'

// ── Nigerian states + LGAs (ported from the old frontend's states-and-lgas.json)
export { NIGERIAN_STATES, lgasForState, stateName, lgaName } from './geo/nigeria'
export type { NigerianState, Lga } from './geo/nigeria'

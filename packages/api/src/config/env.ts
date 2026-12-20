export const ENV = {
  API_BASE_URL: (import.meta.env['VITE_API_BASE_URL'] as string | undefined) ?? 'http://localhost:8090',
  APP_ENV: (import.meta.env['VITE_APP_ENV'] as string | undefined) ?? 'development',
  // Origin of the shared accounts app (sprint 011: accounts.getservd.io). Per-app auth guards
  // redirect an unauthenticated user here with `?target=<app>&redirect_uri=<origin>/auth/callback`.
  // Dev fallback is the accounts app's local port (not yet built; 5173 is unassigned among apps).
  AUTH_BASE_URL: (import.meta.env['VITE_AUTH_BASE_URL'] as string | undefined) ?? 'http://localhost:5173',
  // Dev-only: forces empty-state UI via a `?s=empty` query param (see use-dev-state.ts).
  // Does not gate any data-fetching path — every screen talks to the real API regardless.
  USE_MOCK: (import.meta.env['VITE_USE_MOCK'] as string | undefined) !== 'false',
} as const

export const ENV = {
  API_BASE_URL: (import.meta.env['VITE_API_BASE_URL'] as string | undefined) ?? 'http://localhost:8090',
  APP_ENV: (import.meta.env['VITE_APP_ENV'] as string | undefined) ?? 'development',
  // Origin of the shared accounts app (accounts.getservd.io). Per-app auth guards redirect an
  // unauthenticated user here with `?target=<app>&redirect_uri=<origin>/auth/callback`. Dev fallback
  // is the accounts app's local dev port (`apps/accounts`, Vite :5178).
  AUTH_BASE_URL: (import.meta.env['VITE_AUTH_BASE_URL'] as string | undefined) ?? 'http://localhost:5178',
  // Origins of the role apps. The accounts front door needs these to redirect a user whose role doesn't
  // match the app they opened to their CORRECT app's /auth/callback (the server returns the corrected
  // target slug; accounts maps slug → origin here). Dev fallbacks are each app's Vite port.
  OWNER_BASE_URL: (import.meta.env['VITE_OWNER_BASE_URL'] as string | undefined) ?? 'http://localhost:5174',
  KITCHEN_BASE_URL: (import.meta.env['VITE_KITCHEN_BASE_URL'] as string | undefined) ?? 'http://localhost:5175',
  WAITER_BASE_URL: (import.meta.env['VITE_WAITER_BASE_URL'] as string | undefined) ?? 'http://localhost:5176',
  // Dev-only: forces empty-state UI via a `?s=empty` query param (see use-dev-state.ts).
  // Does not gate any data-fetching path — every screen talks to the real API regardless.
  USE_MOCK: (import.meta.env['VITE_USE_MOCK'] as string | undefined) !== 'false',
} as const

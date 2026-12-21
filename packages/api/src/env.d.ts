// Minimal ambient typing for Vite's `import.meta.env`, so `@servd/api` type-checks under plain
// `tsc` (it builds with tsc, not Vite, and sets `types: []`). The consuming apps run Vite, which
// supplies the real values at build time. We only declare the keys this package reads.
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string
  readonly VITE_APP_ENV?: string
  readonly VITE_USE_MOCK?: string
  readonly VITE_AUTH_BASE_URL?: string
  readonly VITE_OWNER_BASE_URL?: string
  readonly VITE_GUEST_LINK_BASE?: string
  readonly VITE_KITCHEN_BASE_URL?: string
  readonly VITE_WAITER_BASE_URL?: string
  readonly VITE_GUEST_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

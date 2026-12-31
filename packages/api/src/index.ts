// @servd/api — browser data layer. Depends on @servd/core only. NEVER imported by a backend,
// never imported by @servd/ui.
//
// Ported from the old frontend `shared/` (sprint 007 data-layer port): the apiClient
// (envelope-aware fetch, 401→refresh→retry, idempotency keys), the EP endpoint registry, the SSE
// client, the token store, the auth context/provider, the payment launcher, and the react-query
// foundation (client factory + provider) that every feature's api/ hooks build on.
//
// Note: shared TYPES (ApiEnvelope/ApiError/AuthUser/…), money + routes helpers, and resolveError
// live in @servd/core (framework-free); useToast lives in @servd/ui. Import those from there.

// ── HTTP client + endpoints
export { apiClient } from './services/api-client'
export { EP } from './constants/endpoints'

// ── Token store (in-memory access token + localStorage refresh token)
export { tokenStore } from './services/token-store'

// ── SSE live stream
export { sseClient } from './services/sse-client'

// ── Payment launcher (provider-agnostic hosted-surface launch + mock routing)
export { isMockUrl, mockCheckoutUrl, launchPayment } from './services/payment-launcher'

// ── Upload launcher (general-purpose presigned image upload: presign via POST /owner/uploads, PUT
// the file, return the stored publicUrl). Shared by AI-Snap photos and the settings logo upload.
export {
  isMockUploadUrl,
  uploadToPresignedTarget,
  presignAndUpload,
} from './services/upload-launcher'
export type { PresignReq, PresignView } from './services/upload-launcher'
export { useOpenMenuPreview, menuPreviewUrl } from './menu-preview/use-menu-preview'
export type { MenuPreviewLink, OpenMenuPreview } from './menu-preview/use-menu-preview'
export { useImageUpload } from './uploads/use-image-upload'
export type { ImageUpload, ImageUploadKind } from './uploads/use-image-upload'

// ── Contact support (C-07): plain async call (no react-query) so it works inside an ErrorBoundary fallback
export { submitSupportRequest } from './support/submit-support-request'
export type { SupportRequestInput, SupportRequestResult } from './support/submit-support-request'

// ── Auth context + JWT audience decode
export { AuthProvider, useAuth } from './context/auth-context'
export { decodeAudience } from './auth/decode-audience'

// ── Cross-app login handoff (sprint 011): accounts mints a code (authorize), the target app burns it
// for tokens (exchange, with an X-Servd-App header). Used by the accounts app + the apps' /auth/callback.
export { authorize, exchange, listAccesses, myAccesses } from './auth/handoff'
export type { HandoffApp, AuthorizeResult, ExchangeResult, AuthorizeInput } from './auth/handoff'
export { createOnboardingBusiness, getOnboardingProgress, advanceOnboarding, completeOnboarding, signupIdentity, getOnboardingPlans, subscribeOnboarding } from './auth/onboarding'
export type { OnboardingStep, OnboardingProgress, OnboardingBusiness, OnboardingComplete, OnboardingPlan } from './auth/onboarding'
// Headless logic for an app's /auth/callback route (the handoff return leg): exchange the code → login.
export { useAuthCallback } from './auth/use-auth-callback'
export type { AuthCallbackStatus } from './auth/use-auth-callback'

// ── React-query foundation (one client per app, mounted via QueryProvider)
export { createQueryClient } from './query/query-client'
export { QueryProvider } from './query/query-provider'

// ── Export jobs: persisted (localStorage) + polled PDF-export tracker behind the floating tray.
export { ExportJobsProvider, useExportJobs } from './exports/export-jobs-provider'
export type { ExportJobsValue, ExportJobsProviderProps } from './exports/export-jobs-provider'
export type { ExportJob, ExportEvent, ExportSource, ExportStatus, ExportStage, StartExportInput } from './exports/export-types'

// ── Env (base URL etc.)
export { ENV } from './config/env'

// ── Mock mode (USE_MOCK): the seam lives inside apiClient; the app installs fixtures at startup.
// Fixture authors use registerMock/registerMocks/mockError; the app calls installMocks().
export { installMocks } from './mock/install-mocks'
// Seeds a fake authenticated session in mock mode so the sprint-010 auth guards don't bounce a mock
// session to a dead dev port. Call after installMocks() in the app root with the app's audience.
export { seedMockSession } from './mock/seed-mock-session'
export { registerMock, registerMocks, mockError } from './mock/mock-registry'
// The demo storefront menu (shape = guest GuestMenuView), for the guest app's UI-only /demo route —
// renders the storefront without a backend, independent of USE_MOCK.
export { demoGuestMenu } from './mock/fixtures/guest-menu'
export type { MockHandler, MockContext, MockError, HttpMethod } from './mock/mock-registry'

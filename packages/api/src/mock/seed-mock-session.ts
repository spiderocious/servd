import { CATALOGUE } from '@servd/cosmos'
import type { AuthAudience, AuthUser } from '@servd/core'
import { ENV } from '../config/env'
import { tokenStore } from '../services/token-store'
import { registerMock } from './mock-registry'

/**
 * Mock mode seeds data fixtures but, historically, NO auth session — there was no refresh token, so
 * `AuthProvider` settled `loading=false, user=null`. That was harmless until the resilient-UI auth
 * guards landed (sprint 010): a guard now sees `user=null` and redirects the mock session cross-app
 * to `ENV.AUTH_BASE_URL` (a port that isn't built in dev), so you can no longer open a guarded app in
 * mock mode and see its screens.
 *
 * `seedMockSession(audience)` closes that gap in ONE place (this package), keeping the guards dumb and
 * matching the contract that "mock mode fully exercises the app": it seeds `tokenStore` with a
 * decodable fake JWT (so `decodeAudience` yields the right `aud` for nav visibility) + a refresh token
 * (so `AuthProvider`'s restore path RUNS instead of short-circuiting), and registers a `GET /auth/me`
 * fixture returning a mock `AuthUser`. `AuthProvider` then restores a real signed-in user and every
 * guard passes — exactly as it would against the live backend.
 *
 * The IDs below match the owner fixtures' business/branch (`biz_servd_01` / `br_victoria_island_01`)
 * so a seeded session lines up with the seeded data. Call it right after `installMocks()` in the app
 * root, passing the app's audience (`'owner'` for the owner app, `'staff'` for kitchen/waiter). It is
 * a NO-OP when mock mode is off, so nothing here reaches a live build.
 */

const MOCK_BUSINESS_ID = 'biz_servd_01'
const MOCK_BRANCH_ID = 'br_victoria_island_01'

/** base64url (no padding) of a JSON object — the shape `decodeAudience` parses from a JWT payload. */
function base64UrlJson(obj: unknown): string {
  const json = JSON.stringify(obj)
  // btoa over a UTF-8-safe byte string, then make it URL-safe and strip padding.
  const b64 = btoa(unescape(encodeURIComponent(json)))
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/** A structurally-valid, UNSIGNED JWT (`header.payload.sig`) carrying just the `aud`+`exp` claims
 * `decodeAudience` reads. It is never verified (mock mode never calls a real server); the signature
 * segment is a placeholder. */
function fakeJwt(audience: AuthAudience): string {
  const header = base64UrlJson({ alg: 'none', typ: 'JWT' })
  const payload = base64UrlJson({ aud: audience, exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 })
  return `${header}.${payload}.mock`
}

function mockUser(audience: AuthAudience): AuthUser {
  const isOwner = audience === 'owner'
  return {
    id: isOwner ? 'usr_owner_01' : 'usr_staff_01',
    businessId: MOCK_BUSINESS_ID,
    name: isOwner ? 'Mock Owner' : 'Mock Staff',
    email: isOwner ? 'owner@servd.test' : 'staff@servd.test',
    phone: null,
    status: 'active',
    roleId: isOwner ? 'role_owner' : 'role_staff',
    roleName: isOwner ? 'Owner' : 'Kitchen',
    permissions: isOwner ? Object.keys(CATALOGUE) : ['order.view', 'ticket.list', 'call.list', 'app.kitchen.open'],
    homeBranchId: MOCK_BRANCH_ID,
    createdAt: '2026-01-01T00:00:00.000Z',
  }
}

let seeded = false

/**
 * Seed a fake authenticated session for mock mode so guarded apps are browsable in dev. No-op when
 * `ENV.USE_MOCK` is off, or if already seeded. `audience` picks the mock user/role shape and the JWT
 * `aud` claim: `'owner'` for the owner app, `'staff'` for the kitchen/waiter staff apps. (The admin
 * console is a separate realm and seeds its own token elsewhere.)
 */
export function seedMockSession(audience: AuthAudience): void {
  if (seeded || !ENV.USE_MOCK) return
  seeded = true

  const accessToken = fakeJwt(audience)
  tokenStore.setTokens({
    accessToken,
    refreshToken: 'mock-refresh-token',
    accessExpiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    refreshExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  })

  // AuthProvider's restore path calls GET /auth/me; give it a user so the session resolves instead of
  // being cleared. (No auth/me fixture existed before, because mock mode never reached this call.)
  const user = mockUser(audience)
  registerMock('GET', '/auth/me', () => user)
}

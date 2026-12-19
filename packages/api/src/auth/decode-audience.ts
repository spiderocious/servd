import type { AuthAudience } from '@servd/core'

/** Decodes the JWT's payload (unverified — verification is the server's job; this is only for
 * client-side UX like nav visibility) to read the `aud` claim, which `/auth/me`'s body does not
 * surface at all. Lives in `@servd/api` (not `@servd/core`) because it uses the browser `atob`
 * global, and core is pure TS with no DOM lib. */
export function decodeAudience(accessToken: string): AuthAudience | null {
  try {
    const payload = accessToken.split('.')[1]
    if (!payload) return null
    const json = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))) as { aud?: string }
    return (json.aud as AuthAudience) ?? null
  } catch {
    return null
  }
}

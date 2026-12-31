import { ENV, type HandoffApp } from '@servd/api'
import { ROUTES } from '@servd/core'

/**
 * Parse + validate the handoff query the role apps redirect in with:
 * `?target=<owner|kitchen|waiter>&redirect_uri=<app-origin>/auth/callback`.
 *
 * This is a STRUCTURAL / UX gate, not the security boundary: the backend's `/auth/authorize` is the
 * authoritative fail-closed check (it re-validates `target` against its audience map and `redirectUri`
 * against `AUTH_REDIRECT_ALLOWED_ORIGINS`). We validate here only so a malformed or hostile link shows
 * a clean "invalid sign-in link" screen instead of being forwarded to the API or — worse — used as an
 * open redirect. We therefore never redirect anywhere we derived from untrusted input without the
 * backend having first echoed it back as the validated `redirectUri`.
 */

const HANDOFF_APPS: readonly HandoffApp[] = ['owner', 'kitchen', 'waiter']

export interface HandoffParams {
  target: HandoffApp
  redirectUri: string
}

/**
 * Login has two modes (sprint 021 F2):
 *  - `handoff`: a valid `?target`+`redirect_uri` (an app redirected here) → verify OTP, mint a code for
 *    that target, redirect back. The original, unchanged flow.
 *  - `direct`: NO target (landing-page "Log in", or a bare visit) → verify OTP, then show the
 *    access-selection screen (F3). A missing target is now a VALID state, not a dead-end.
 * A *malformed* target/redirect (present but wrong) is still an error, so a hostile link shows a clean
 * message and is never forwarded.
 */
export type HandoffParseResult =
  | { ok: true; mode: 'handoff'; params: HandoffParams }
  | { ok: true; mode: 'direct' }
  | { ok: false; reason: string }

/** The app label shown to the user ("Continue to <App>"). */
export const APP_LABEL: Record<HandoffApp, string> = {
  owner: 'Servd Owner',
  kitchen: 'Servd Kitchen',
  waiter: 'Servd Waiter',
}

function isHandoffApp(value: string): value is HandoffApp {
  return (HANDOFF_APPS as readonly string[]).includes(value)
}

/** The /auth/callback URL for each role app, from ENV (dev fallbacks are the apps' Vite ports). */
const APP_BASE_URL: Record<HandoffApp, string> = {
  owner: ENV.OWNER_BASE_URL,
  kitchen: ENV.KITCHEN_BASE_URL,
  waiter: ENV.WAITER_BASE_URL,
}

/**
 * The callback URL to redirect a corrected sign-in to — `<app origin>/auth/callback?code=<code>`. Used
 * when the backend returns a `correctedTarget` (the account's role didn't match the app it opened). The
 * origin comes from the accounts app's OWN env, never from user input, so this is not an open redirect.
 */
export function correctedCallbackUrl(target: HandoffApp, code: string): string {
  const base = APP_BASE_URL[target].replace(/\/$/, '')
  const url = new URL(`${base}${ROUTES.AUTH_CALLBACK.absPath}`)
  url.searchParams.set('code', code)
  return url.toString()
}

/**
 * The bare `<app origin>/auth/callback` URL for an app (no code) — the `redirectUri` the access picker
 * (sprint 021 F3) sends to `/auth/authorize`. Origin comes from the accounts app's OWN env, never user
 * input, so authorizing a picked access is not an open redirect (same property `correctedCallbackUrl`
 * relies on). The backend re-validates it against its allow-list.
 */
export function callbackUrlFor(target: HandoffApp): string {
  const base = APP_BASE_URL[target].replace(/\/$/, '')
  return `${base}${ROUTES.AUTH_CALLBACK.absPath}`
}

export function parseHandoff(search: URLSearchParams): HandoffParseResult {
  const target = (search.get('target') ?? '').trim().toLowerCase()
  const redirectUri = (search.get('redirect_uri') ?? '').trim()

  // No target at all ⇒ DIRECT mode (landing-page "Log in" / bare visit). Not a dead-end: after OTP we
  // show the access picker. A target that's present-but-wrong is still an error (hostile/broken link).
  if (!target && !redirectUri) return { ok: true, mode: 'direct' }

  if (!target) return { ok: false, reason: 'This sign-in link is missing its target app.' }
  if (!isHandoffApp(target)) {
    return { ok: false, reason: `Unknown target app “${target}”.` }
  }
  if (!redirectUri) return { ok: false, reason: 'This sign-in link is missing its return address.' }

  // Structural check: must be an absolute http(s) URL whose path is exactly the callback route. We do
  // NOT allow-list the origin on the client (that lives in backend config, the source of truth); an
  // origin the backend doesn't trust is rejected at `/auth/authorize`, and we surface that error.
  let parsed: URL
  try {
    parsed = new URL(redirectUri)
  } catch {
    return { ok: false, reason: 'This sign-in link has an invalid return address.' }
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { ok: false, reason: 'This sign-in link has an unsupported return address.' }
  }
  if (parsed.pathname !== '/auth/callback') {
    return { ok: false, reason: 'This sign-in link has an unexpected return address.' }
  }

  return { ok: true, mode: 'handoff', params: { target, redirectUri } }
}

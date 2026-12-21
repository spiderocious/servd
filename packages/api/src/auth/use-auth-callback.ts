import { useEffect, useRef } from 'react'
import { useMutation } from '@tanstack/react-query'
import { ApiError, resolveError } from '@servd/core'
import { tokenStore } from '../services/token-store'
import { exchange, type HandoffApp } from './handoff'
import { useAuth } from '../context/auth-context'

/**
 * Headless logic for an app's `/auth/callback` route — the return leg of the cross-app login handoff
 * (sprint 011). Given the one-time `code` the accounts app redirected back with, it exchanges the code
 * for the real token pair (binding the exchange to this app via the `X-Servd-App` header), stores the
 * tokens, and establishes the auth session.
 *
 * The exchange is a one-shot ACTION → a `useMutation` (per the frontend constitution: all server I/O
 * goes through react-query, never a bare `useEffect + fetch`). React Query owns the request lifecycle
 * and gives us `status`/`error` directly — no hand-rolled loading/error `useState`. A single guarded
 * effect only KICKS the mutation once (it contains no fetch and no state), and the ref latch keeps the
 * one-time code from being spent twice under React StrictMode's double-invoke.
 *
 * The callback SCREEN renders a spinner while `status==='pending'`, calls `onDone()` on `'success'`,
 * and shows `error` + a link back to login on `'error'`. Router-agnostic on purpose: `@servd/api` has
 * no react-router dependency, so navigation stays in the app.
 */
export type AuthCallbackStatus = 'pending' | 'success' | 'error'

export function useAuthCallback(code: string | null, app: HandoffApp) {
  const { login } = useAuth()

  const mutation = useMutation({
    mutationFn: () => {
      if (!code) return Promise.reject(new MissingCodeError())
      return exchange(code, app)
    },
    onSuccess: ({ tokens, user }) => {
      tokenStore.setTokens(tokens)
      login(tokens, user)
    },
  })

  // Kick the one-shot exchange exactly once on mount. The ref latch survives StrictMode's double
  // mount so a single-use code is never exchanged twice. `mutate` is stable; the effect holds no
  // fetch and no state of its own — react-query owns both.
  const kicked = useRef(false)
  const mutate = mutation.mutate
  useEffect(() => {
    if (kicked.current) return
    kicked.current = true
    mutate()
  }, [mutate])

  const status: AuthCallbackStatus = mutation.isSuccess
    ? 'success'
    : mutation.isError
      ? 'error'
      : 'pending'

  const error = mutation.isError ? messageFor(mutation.error) : null

  return { status, error }
}

class MissingCodeError extends Error {
  constructor() {
    super('missing code')
    this.name = 'MissingCodeError'
  }
}

function messageFor(err: unknown): string {
  if (err instanceof MissingCodeError) {
    return 'This sign-in link is missing its code. Please sign in again.'
  }
  if (err instanceof ApiError) return resolveError(err).message
  return 'We couldn’t complete sign-in. Please try again.'
}

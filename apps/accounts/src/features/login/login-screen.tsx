import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ApiError, ROUTES } from '@servd/core'
import { Button, Flex, FormField, Input, OtpInput, ResendTimer, Stack, Text } from '@servd/ui'
import { Mail } from '@icons'
import { AuthCard } from '../widgets/auth-card'
import { HeaderLink } from '../widgets/header-link'
import { useAuthorize, useLoginStart } from './api/use-login'
import { APP_LABEL, correctedCallbackUrl, parseHandoff, type HandoffParams } from './lib/handoff-target'
import { AudienceMismatch } from './audience-mismatch'

const AUDIENCE_MISMATCH_CODE = 'SV-AUTH-ERR-0125'

/**
 * Accounts · Login — the cross-app sign-in front door (Features 1 + 4).
 *
 * Two phases on one screen (so the handoff query params survive without threading router state):
 *   1. email → `POST /auth/login {email}` (start OTP)
 *   2. OTP   → `POST /auth/authorize {email, code, target, redirectUri}` (verify + mint code)
 *      → hard-redirect the browser to `redirectUri?code=<code>`, back into the target app.
 *
 * The phase is pure UI state (`useState`), not server data; all I/O is TanStack mutations. If the
 * target app's required audience doesn't match the user's role (e.g. a kitchen staffer opening the
 * owner app), `/auth/authorize` returns SV-AUTH-ERR-0125 and we show the audience-mismatch interstitial
 * instead of a raw error (Feature 4).
 */
export function LoginScreen() {
  const [search] = useSearchParams()
  const handoff = useMemo(() => parseHandoff(search), [search])

  if (!handoff.ok) {
    return (
      <AuthCard title="Can’t sign you in" subtitle={handoff.reason}>
        <Text tone="text-muted" size="body-sm" align="center">
          Open Servd from your app’s link and try again. If this keeps happening, contact support.
        </Text>
      </AuthCard>
    )
  }

  return <LoginFlow params={handoff.params} query={search.toString()} />
}

function LoginFlow({ params, query }: { params: HandoffParams; query: string }) {
  const { target, redirectUri } = params
  const appLabel = APP_LABEL[target]

  const [phase, setPhase] = useState<'email' | 'code'>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')

  const start = useLoginStart()
  const authorizeMut = useAuthorize()

  function submitEmail(e: React.FormEvent) {
    e.preventDefault()
    const value = email.trim()
    if (!value) return
    start.mutate(value, {
      onSuccess: () => {
        setPhase('code')
        setCode('')
      },
    })
  }

  function submitCode(value: string) {
    authorizeMut.mutate(
      { email: email.trim(), code: value, target, redirectUri },
      {
        onSuccess: (result) => {
          // If the account's role didn't match this app, the backend minted a code anyway and named the
          // app it SHOULD open. Redirect there (origin from accounts' own env, never user input), after a
          // brief "Signing you in as <name> (<role>)…" beat so the switch isn't jarring.
          if (result.correctedTarget && result.correctedTarget !== target) {
            const dest = correctedCallbackUrl(result.correctedTarget, result.code)
            window.setTimeout(() => window.location.assign(dest), 1200)
            return
          }
          // Normal match: the backend echoes the validated redirectUri. Append the one-time code and
          // hard-redirect the browser back into the target app's /auth/callback.
          const url = new URL(result.redirectUri)
          url.searchParams.set('code', result.code)
          window.location.assign(url.toString())
        },
      },
    )
  }

  function resend() {
    start.mutate(email.trim(), { onSuccess: () => setCode('') })
  }

  // Audience mismatch with no clear "correct" app (ambiguous staff role): show the pick-an-app
  // interstitial. (When the backend CAN name the right app it corrects the redirect instead — below.)
  if (authorizeMut.error instanceof ApiError && authorizeMut.error.code === AUDIENCE_MISMATCH_CODE) {
    return <AudienceMismatch attemptedApp={appLabel} />
  }

  // Role didn't match this app, but the backend knows where the account belongs and minted a code for
  // it. Show a brief "Signing you in as <name> (<role>)…" beat while submitCode redirects to that app.
  const corrected = authorizeMut.data?.correctedTarget
  if (corrected && corrected !== target) {
    const who = authorizeMut.data?.displayName?.trim()
    const role = authorizeMut.data?.roleName?.trim()
    return (
      <AuthCard
        title={`Taking you to ${APP_LABEL[corrected]}`}
        subtitle={
          who
            ? <>Signing you in as <strong>{who}</strong>{role ? <> ({role})</> : null}. One moment…</>
            : 'Signing you in. One moment…'
        }
      >
        <Text size="body-sm" tone="text-muted">
          This account opens {APP_LABEL[corrected]}, so we’re sending you there instead.
        </Text>
      </AuthCard>
    )
  }

  if (phase === 'email') {
    const error = messageFor(start.error)
    // Only owners self-signup; staff are invited from the Owner app, so no signup link on their flow.
    const signupHref = `${ROUTES.ACCOUNTS.SIGN_UP.absPath}?${query}`
    return (
      <AuthCard
        title="Welcome back"
        subtitle={`Sign in to ${appLabel}. We’ll email you a one-time code, no password needed.`}
        headerAction={target === 'owner' ? <HeaderLink to={signupHref}>Sign up</HeaderLink> : undefined}
      >
        <form onSubmit={submitEmail} noValidate>
          <Stack gap={5}>
            <FormField label="Work email" htmlFor="accounts-email" error={error}>
              <Input
                id="accounts-email"
                type="email"
                autoComplete="email"
                autoFocus
                placeholder="you@restaurant.ng"
                value={email}
                leftElement={<Mail size={16} aria-hidden="true" />}
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormField>
            <Button type="submit" variant="primary" fullWidth loading={start.isPending} disabled={!email.trim()}>
              Send code
            </Button>
            {target === 'owner' ? (
              <Text size="body-sm" tone="text-muted">
                New to Servd?{' '}
                <Link to={signupHref} style={{ color: 'var(--color-text-link)', fontWeight: 500 }}>
                  Create an account
                </Link>
              </Text>
            ) : null}
          </Stack>
        </form>
      </AuthCard>
    )
  }

  const error = messageFor(authorizeMut.error)
  return (
    <AuthCard
      title="Enter your code"
      subtitle={<>We sent a 6-digit code to <strong>{email.trim()}</strong>.</>}
    >
      <Stack gap={5}>
        <OtpInput
          value={code}
          onChange={(next) => {
            setCode(next)
            if (next.length === 6) submitCode(next)
          }}
          disabled={authorizeMut.isPending}
        />
        {error ? (
          <Text tone="text-danger" size="body-sm" role="alert">
            {error}
          </Text>
        ) : null}
        <ResendTimer secondsLeft={start.isPending ? 30 : 0} onResend={resend} />
        {/* Left-aligned with the rest of the form (A-14). The ghost button has 12px of inner padding, so
            pull it back by that much and its LABEL lines up with "Didn't get it?" above. */}
        <Flex justify="start">
          <Button
            variant="ghost"
            size="sm"
            style={{ marginInlineStart: -12 }}
            onClick={() => {
              setPhase('email')
              setCode('')
            }}
          >
            Use a different email
          </Button>
        </Flex>
      </Stack>
    </AuthCard>
  )
}

/** An ApiError shows its own message; a non-ApiError means the request never reached the server. */
function messageFor(err: unknown): string | undefined {
  if (!err) return undefined
  if (err instanceof ApiError) return err.message
  return "Couldn’t reach the server. Check your connection and try again."
}

import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ApiError, ROUTES } from '@servd/core'
import { signupIdentity } from '@servd/api'
import { Button, Flex, FormField, Input, OtpInput, ResendTimer, Spinner, Stack, Text } from '@servd/ui'
import { useMutation } from '@tanstack/react-query'
import { Mail } from '@icons'
import { AuthCard } from '../widgets/auth-card'
import { HeaderLink } from '../widgets/header-link'
import { useSignupStart } from './api/use-signup'

/**
 * Accounts · Signup — IDENTITY-ONLY (sprint 021 F5). Signup creates only the person (name + email,
 * verified by OTP); the restaurant and everything about it are set up afterwards in the onboarding
 * wizard. So this screen collects just name + email, then routes into `/onboarding` with the short-lived
 * identity token the backend returns.
 *
 * Two phases on one screen:
 *   1. name + email → `POST /auth/signup {email}` (start OTP)
 *   2. OTP → `POST /auth/signup/identity {email, name, code}` → identity + identity token
 *      → navigate to `/onboarding?t=<identityToken>` (the resumable setup wizard).
 *
 * Owner-only entry: staff are invited from the Owner app, never self-signup. No handoff target needed
 * here anymore — signup no longer provisions a business or hands off directly; the wizard does that at
 * the end via its own owner handoff.
 *
 * @figma-key accounts.signup
 * @figma-frame 6129:5219 default/desktop/light
 * @figma-frame 6129:5262 verify-email/desktop/light
 */
export function SignupScreen() {
  const [search] = useSearchParams()
  const navigate = useNavigate()
  const query = search.toString()
  const loginHref = query ? `${ROUTES.ACCOUNTS.LOGIN.absPath}?${query}` : ROUTES.ACCOUNTS.LOGIN.absPath

  const [phase, setPhase] = useState<'details' | 'code'>('details')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')

  const start = useSignupStart()
  const signup = useMutation({
    mutationFn: (input: { email: string; name: string; code: string }) => signupIdentity(input),
  })

  const detailsValid = name.trim() !== '' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

  function submitDetails(e: React.FormEvent) {
    e.preventDefault()
    if (!detailsValid) return
    start.mutate(email.trim(), { onSuccess: () => { setPhase('code'); setCode('') } })
  }

  function submitCode(value: string) {
    signup.mutate(
      { email: email.trim(), name: name.trim(), code: value },
      {
        onSuccess: (res) => {
          // Into the onboarding wizard with the identity token. A brand-new identity has no accesses, so
          // the wizard starts at step 1 (create the restaurant). (An existing identity signing up again
          // also lands here with a fresh token to add another restaurant.)
          const to = `${ROUTES.ACCOUNTS.ONBOARDING.absPath}?t=${encodeURIComponent(res.identityToken)}`
          navigate(to, { replace: true })
        },
      },
    )
  }

  function resend() {
    start.mutate(email.trim(), { onSuccess: () => setCode('') })
  }

  if (signup.isSuccess) {
    return (
      <AuthCard title="Setting up" subtitle="Taking you to set up your restaurant…">
        <Flex justify="center"><Spinner size="lg" /></Flex>
      </AuthCard>
    )
  }

  if (phase === 'details') {
    const error = messageFor(start.error)
    return (
      <AuthCard
        title="Create your account"
        subtitle="Set up your Servd account in a minute. We’ll email you a one-time code — no password needed."
        headerAction={<HeaderLink to={loginHref}>Sign in</HeaderLink>}
      >
        <form onSubmit={submitDetails} noValidate>
          <Stack gap={5}>
            <FormField label="Your name" htmlFor="su-owner">
              <Input
                id="su-owner"
                autoFocus
                placeholder="e.g. Ada Okafor"
                value={name}
                autoComplete="name"
                onChange={(e) => setName(e.target.value)}
              />
            </FormField>
            <FormField label="Email address" htmlFor="su-email" error={error}>
              <Input
                id="su-email"
                type="email"
                autoComplete="email"
                placeholder="you@restaurant.ng"
                value={email}
                leftElement={<Mail size={16} aria-hidden="true" />}
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormField>
            <Button type="submit" variant="primary" fullWidth loading={start.isPending} disabled={!detailsValid}>
              Send code
            </Button>
            <Text size="body-sm" tone="text-muted">
              Already have an account?{' '}
              <Link to={loginHref} style={{ color: 'var(--color-text-link)', fontWeight: 500 }}>
                Sign in
              </Link>
            </Text>
          </Stack>
        </form>
      </AuthCard>
    )
  }

  const error = messageFor(signup.error)
  return (
    <AuthCard title="Enter your code" subtitle={<>We sent a 6-digit code to <strong>{email.trim()}</strong>.</>}>
      <Stack gap={5}>
        <OtpInput
          value={code}
          onChange={(next) => {
            setCode(next)
            if (next.length === 6) submitCode(next)
          }}
          disabled={signup.isPending}
        />
        {error ? (
          <Text tone="text-danger" size="body-sm" role="alert">
            {error}
          </Text>
        ) : null}
        <ResendTimer secondsLeft={start.isPending ? 30 : 0} onResend={resend} />
        <Flex justify="start">
          <Button variant="ghost" size="sm" style={{ marginInlineStart: -12 }} onClick={() => { setPhase('details'); setCode('') }}>
            Use a different email
          </Button>
        </Flex>
      </Stack>
    </AuthCard>
  )
}

function messageFor(err: unknown): string | undefined {
  if (!err) return undefined
  if (err instanceof ApiError) return err.message
  return "Couldn’t reach the server. Check your connection and try again."
}

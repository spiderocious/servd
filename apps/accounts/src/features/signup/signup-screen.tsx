import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ApiError, ROUTES } from '@servd/core'
import { signupIdentity } from '@servd/api'
import { Button, Checkbox, Flex, FormField, Input, OtpInput, ResendTimer, Spinner, Stack, Text } from '@servd/ui'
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
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [code, setCode] = useState('')

  const start = useSignupStart()
  const signup = useMutation({
    mutationFn: (input: { email: string; name: string; phone?: string; code: string }) => signupIdentity(input),
  })

  // Phone is collected + validated (NG 10-digit local number) and saved on the identity — we just don't
  // send an OTP to it (email-OTP-first). Optional-but-validated: blank is fine, junk is not.
  const phoneDigits = phone.replace(/\D/g, '')
  const phoneValid = phoneDigits === '' || phoneDigits.length === 10
  const detailsValid =
    name.trim() !== '' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && phoneValid && consent

  function submitDetails(e: React.FormEvent) {
    e.preventDefault()
    if (!detailsValid) return
    start.mutate(email.trim(), { onSuccess: () => { setPhase('code'); setCode('') } })
  }

  function submitCode(value: string) {
    signup.mutate(
      { email: email.trim(), name: name.trim(), phone: phoneDigits ? `+234${phoneDigits}` : undefined, code: value },
      {
        onSuccess: (res) => {
          // Into the onboarding wizard with the identity token. A brand-new identity has no accesses, so
          // the wizard starts at step 1 (create the restaurant). (An existing identity signing up again
          // also lands here with a fresh token to add another restaurant.) Carry the owner's name so step 1
          // can greet "Hi {firstName}" before any business (and thus any progress) exists.
          const to = `${ROUTES.ACCOUNTS.ONBOARDING.absPath}?t=${encodeURIComponent(res.identityToken)}&on=${encodeURIComponent(name.trim())}`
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
        title="Create your Servd account"
        subtitle="Start your 14-day free trial. No card needed, and you’ll be taking orders today."
        headerAction={<HeaderLink to={loginHref}>Log in</HeaderLink>}
      >
        <form onSubmit={submitDetails} noValidate>
          <Stack gap={8}>
            <FormField label="Full name" htmlFor="su-owner">
              <Input
                id="su-owner"
                autoFocus
                placeholder="Adaeze Okafor"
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
                placeholder="adaeze@peppersoupvilla.ng"
                value={email}
                leftElement={<Mail size={16} aria-hidden="true" />}
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormField>
            <FormField
              label="Phone number"
              htmlFor="su-phone"
              hint="We’ll text you when a big order comes in."
              error={phone.trim() !== '' && !phoneValid ? 'Enter a valid 10-digit number' : undefined}
            >
              <Input
                id="su-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="803 412 7781"
                value={phone}
                leftElement={<Text size="body-sm" tone="text-muted">+234</Text>}
                onChange={(e) => setPhone(e.target.value)}
              />
            </FormField>
            <Checkbox
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              label={
                <>
                  I agree to Servd’s{' '}
                  <a href="/terms" style={{ color: 'var(--color-text-link)', fontWeight: 500 }}>Terms of service</a>
                  {' '}and{' '}
                  <a href="/privacy" style={{ color: 'var(--color-text-link)', fontWeight: 500 }}>Privacy policy</a>
                </>
              }
            />
            <Button type="submit" variant="primary" fullWidth loading={start.isPending} disabled={!detailsValid}>
              Create account
            </Button>
            <Text size="body-sm" tone="text-muted" align="center">
              Already have an account?{' '}
              <Link to={loginHref} style={{ color: 'var(--color-text-link)', fontWeight: 500 }}>
                Log in
              </Link>
            </Text>
          </Stack>
        </form>
      </AuthCard>
    )
  }

  const error = messageFor(signup.error)
  return (
    <AuthCard
      title="Check your email"
      subtitle={<>We sent a 6-digit code to <strong>{email.trim()}</strong>. It expires in 10 minutes.</>}
    >
      <Stack gap={8}>
        <FormField label="Enter code" htmlFor="su-code">
          <OtpInput
            value={code}
            onChange={(next) => {
              setCode(next)
              if (next.length === 6) submitCode(next)
            }}
            disabled={signup.isPending}
          />
        </FormField>
        {error ? (
          <Text tone="text-danger" size="body-sm" role="alert">
            {error}
          </Text>
        ) : null}
        <Button
          type="button"
          variant="primary"
          fullWidth
          loading={signup.isPending}
          disabled={code.length !== 6}
          onClick={() => submitCode(code)}
        >
          Verify email
        </Button>
        <Flex justify="center">
          <ResendTimer secondsLeft={start.isPending ? 24 : 0} onResend={resend} />
        </Flex>
        <Text size="body-sm" tone="text-muted" align="center">
          Wrong email?{' '}
          <button
            type="button"
            onClick={() => { setPhase('details'); setCode('') }}
            style={{ color: 'var(--color-text-link)', fontWeight: 600, background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit' }}
          >
            Change it
          </button>
        </Text>
      </Stack>
    </AuthCard>
  )
}

function messageFor(err: unknown): string | undefined {
  if (!err) return undefined
  if (err instanceof ApiError) return err.message
  return "Couldn’t reach the server. Check your connection and try again."
}

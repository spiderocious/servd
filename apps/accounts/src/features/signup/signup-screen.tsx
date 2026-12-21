import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ApiError, ROUTES, NIGERIAN_STATES, lgasForState, stateName, lgaName } from '@servd/core'
import { Button, FormField, Grid, Input, OtpInput, ResendTimer, Select, Stack, Text } from '@servd/ui'
import { Mail } from '@icons'
import { AuthCard } from '../widgets/auth-card'
import { HeaderLink } from '../widgets/header-link'
import { parseHandoff, type HandoffParams } from '../login/lib/handoff-target'
import { useSignupComplete, useSignupStart } from './api/use-signup'

const RESTAURANT_TYPES = [
  'Full-service restaurant',
  'Quick service / fast food',
  'Café / coffee shop',
  'Bar & grill',
  'Food truck',
  'Cloud kitchen',
  'Bakery',
  'Fine dining',
]

/**
 * Accounts · Signup — new business + owner, then straight into the owner app (Feature 2).
 *
 * Signup only ever creates an OWNER, so the handoff target is always the owner app. We reuse the same
 * `?target=owner&redirect_uri=<owner>/auth/callback` query the login screen carries over on its
 * "Create an account" link — a direct hit with no params shows the same clean error, and we never
 * fabricate a redirect. Only the fields `POST /auth/signup` accepts are collected here
 * (businessName, ownerName, phone, type); richer profile data (cuisine, address) is the owner app's
 * job post-signup, out of scope for the auth front door.
 *
 * Two phases on one screen (so the details + handoff params survive without router state):
 *   1. details (incl. email) → `POST /auth/signup {email}` (start OTP)
 *   2. OTP → `POST /auth/signup {full body + code + target + redirectUri}` → returns `handoffCode`
 *      → hard-redirect to `redirectUri?code=<handoffCode>`, into the owner app's /auth/callback.
 */
export function SignupScreen() {
  const [search] = useSearchParams()
  const handoff = useMemo(() => parseHandoff(search), [search])

  if (!handoff.ok) {
    return (
      <AuthCard title="Can’t start sign-up" subtitle={handoff.reason}>
        <Text tone="text-muted" size="body-sm" align="center">
          Open Servd from your app’s link to create an account.
        </Text>
      </AuthCard>
    )
  }
  if (handoff.params.target !== 'owner') {
    return (
      <AuthCard
        title="Sign-up is for owners"
        subtitle="Only restaurant owners create accounts. Staff are invited from the Owner app."
      >
        <Text tone="text-muted" size="body-sm" align="center">
          Ask your restaurant’s owner to invite you, then sign in with the link they send.
        </Text>
      </AuthCard>
    )
  }

  return <SignupFlow params={handoff.params} query={search.toString()} />
}

function SignupFlow({ params, query }: { params: HandoffParams; query: string }) {
  const { redirectUri } = params
  const loginHref = `${ROUTES.ACCOUNTS.LOGIN.absPath}?${query}`
  const [phase, setPhase] = useState<'details' | 'code'>('details')
  const [businessName, setBusinessName] = useState('')
  const [ownerName, setOwnerName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [type, setType] = useState('')
  // state/lga hold the ref-data CODES while the user picks (an LGA name repeats across states — e.g.
  // two "Surulere"s — so a code keeps the selection unambiguous); resolved to plain NAMES at submit.
  const [stateCode, setStateCode] = useState('')
  const [lgaCode, setLgaCode] = useState('')
  const [code, setCode] = useState('')

  const lgaOptions = useMemo(() => lgasForState(stateCode), [stateCode])

  const start = useSignupStart()
  const complete = useSignupComplete()

  const detailsValid =
    businessName.trim() !== '' &&
    ownerName.trim() !== '' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) &&
    phone.trim() !== '' &&
    type !== '' &&
    stateCode !== '' &&
    lgaCode !== ''

  function submitDetails(e: React.FormEvent) {
    e.preventDefault()
    if (!detailsValid) return
    start.mutate(email.trim(), { onSuccess: () => { setPhase('code'); setCode('') } })
  }

  function submitCode(value: string) {
    complete.mutate(
      {
        businessName: businessName.trim(),
        ownerName: ownerName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        type,
        state: stateName(stateCode),
        lga: lgaName(stateCode, lgaCode),
        code: value,
        target: 'owner',
        redirectUri,
      },
      {
        onSuccess: (result) => {
          if (!result.handoffCode) {
            // No code means the server couldn't mint the handoff (e.g. redirect not allow-listed).
            // Don't guess a destination — surface it rather than silently stranding a new account.
            return
          }
          const url = new URL(redirectUri)
          url.searchParams.set('code', result.handoffCode)
          window.location.assign(url.toString())
        },
      },
    )
  }

  function resend() {
    start.mutate(email.trim(), { onSuccess: () => setCode('') })
  }

  if (phase === 'details') {
    const error = messageFor(start.error)
    return (
      <AuthCard
        title="Create your account"
        subtitle="Guests order and pay from a QR code at their table. You see every order, call and naira in one place. Start your 14-day free trial — no card required."
        headerAction={<HeaderLink to={loginHref}>Sign in</HeaderLink>}
      >
        <form onSubmit={submitDetails} noValidate>
          <Stack gap={5}>
            <FormField label="Business name" htmlFor="su-business">
              <Input
                id="su-business"
                autoFocus
                placeholder="e.g. The Peppersoup Villa"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
              />
            </FormField>
            <FormField label="Your name" htmlFor="su-owner">
              <Input
                id="su-owner"
                placeholder="e.g. Ada Okafor"
                value={ownerName}
                autoComplete="name"
                onChange={(e) => setOwnerName(e.target.value)}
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
            <FormField label="Phone number" htmlFor="su-phone">
              <Input
                id="su-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="803 412 7756"
                value={phone}
                leftElement={<Text size="body-sm">🇳🇬 +234</Text>}
                onChange={(e) => setPhone(e.target.value)}
              />
            </FormField>
            <FormField label="Restaurant type" htmlFor="su-type">
              <Select
                id="su-type"
                placeholder="Select a type"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                {RESTAURANT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </FormField>
            <Grid cols={2} gap={3}>
              <FormField label="State" htmlFor="su-state">
                <Select
                  id="su-state"
                  placeholder="State"
                  value={stateCode}
                  onChange={(e) => {
                    setStateCode(e.target.value)
                    setLgaCode('')
                  }}
                >
                  {NIGERIAN_STATES.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.name}
                    </option>
                  ))}
                </Select>
              </FormField>
              <FormField label="LGA" htmlFor="su-lga">
                <Select
                  id="su-lga"
                  placeholder="LGA"
                  value={lgaCode}
                  disabled={!stateCode}
                  onChange={(e) => setLgaCode(e.target.value)}
                >
                  {lgaOptions.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.name}
                    </option>
                  ))}
                </Select>
              </FormField>
            </Grid>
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

  // A success with no handoffCode means the account was created but the server couldn't mint the
  // cross-origin handoff (e.g. redirect not allow-listed). Surface it rather than hanging on a spinner.
  const noHandoff = complete.isSuccess && !complete.data?.handoffCode
  const error =
    messageFor(complete.error) ??
    (noHandoff
      ? 'Your account was created, but we couldn’t open the app automatically. Please sign in.'
      : undefined)
  return (
    <AuthCard title="Enter your code" subtitle={<>We sent a 6-digit code to <strong>{email.trim()}</strong>.</>}>
      <Stack gap={5}>
        <OtpInput
          value={code}
          onChange={(next) => {
            setCode(next)
            if (next.length === 6) submitCode(next)
          }}
          disabled={complete.isPending}
        />
        {error ? (
          <Text tone="text-danger" size="body-sm" role="alert">
            {error}
          </Text>
        ) : null}
        <ResendTimer secondsLeft={start.isPending ? 30 : 0} onResend={resend} />
        <Button variant="ghost" size="sm" onClick={() => { setPhase('details'); setCode('') }}>
          Back
        </Button>
      </Stack>
    </AuthCard>
  )
}

function messageFor(err: unknown): string | undefined {
  if (!err) return undefined
  if (err instanceof ApiError) return err.message
  return "Couldn’t reach the server. Check your connection and try again."
}

import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ApiError, NIGERIAN_STATES, lgasForState, lgaName, stateName } from '@servd/core'
import type { OnboardingStep } from '@servd/api'
import { Button, Flex, FormField, Input, Select, Spinner, Stack, Text } from '@servd/ui'
import { AuthCard } from '../widgets/auth-card'
import { callbackUrlFor } from '../login/lib/handoff-target'
import {
  useAdvanceStep,
  useCompleteOnboarding,
  useCreateBusiness,
  useOnboardingPlans,
  useOnboardingProgress,
  useSubscribe,
} from './api/use-onboarding'

/**
 * Onboarding wizard (sprint 021 F5/F6/F7) — turns a signed-up identity into a working restaurant:
 * profile → location → plan + checkout (mandatory) → payout (skippable) → hand off into the owner app.
 *
 * Runs under the short-lived identity token (from signup / access-select / "Add a restaurant"), passed
 * as `?t=<identityToken>` plus an optional `?businessId=` (set after step 1, so a reload resumes the
 * same restaurant). The server owns step order + the checkout gate; this screen renders `progress` and
 * drives each step. Composition only, zero Tailwind, light mode.
 *
 * @figma-key accounts.onboarding
 */
export function OnboardingScreen() {
  const [search, setSearch] = useSearchParams()
  const identityToken = search.get('t') ?? ''
  const businessId = search.get('businessId')
  // Add-a-branch: the switcher passes the source restaurant id + name so step 1 renders the copy-over
  // form instead of the blank new-restaurant form.
  const branchOf = search.get('branchOf')
  const branchOfName = search.get('branchOfName')

  if (!identityToken) {
    return (
      <AuthCard title="Let’s set up your restaurant" subtitle="Your session has expired.">
        <Text tone="text-muted" size="body-sm">Log in again to continue setting up.</Text>
      </AuthCard>
    )
  }

  return (
    <OnboardingFlow
      identityToken={identityToken}
      businessId={businessId}
      branchOf={branchOf}
      branchOfName={branchOfName}
      onBusiness={(id) => {
        const next = new URLSearchParams(search)
        next.set('businessId', id)
        setSearch(next, { replace: true })
      }}
    />
  )
}

function OnboardingFlow({
  identityToken,
  businessId,
  branchOf,
  branchOfName,
  onBusiness,
}: {
  identityToken: string
  businessId: string | null
  branchOf?: string | null
  branchOfName?: string | null
  onBusiness: (id: string) => void
}) {
  const progressQ = useOnboardingProgress(identityToken, businessId)
  const step: OnboardingStep = businessId ? (progressQ.data?.currentStep ?? 'profile') : 'profile'

  if (businessId && progressQ.isLoading) {
    return (
      <AuthCard title="Setting up" subtitle="One moment…">
        <Flex justify="center"><Spinner size="lg" /></Flex>
      </AuthCard>
    )
  }

  return (
    <StepRouter
      step={step}
      identityToken={identityToken}
      businessId={businessId}
      branchOf={branchOf}
      branchOfName={branchOfName}
      onBusiness={onBusiness}
    />
  )
}

function StepRouter({
  step,
  identityToken,
  businessId,
  branchOf,
  branchOfName,
  onBusiness,
}: {
  step: OnboardingStep
  identityToken: string
  businessId: string | null
  branchOf?: string | null
  branchOfName?: string | null
  onBusiness: (id: string) => void
}) {
  // Step 1 (profile) also creates the business if we don't have one yet.
  if (!businessId || step === 'profile') {
    return <StepProfile identityToken={identityToken} branchOf={branchOf} branchOfName={branchOfName} onBusiness={onBusiness} />
  }
  if (step === 'location') {
    return <StepLocation identityToken={identityToken} businessId={businessId} />
  }
  if (step === 'plan') {
    return <StepPlan identityToken={identityToken} businessId={businessId} />
  }
  if (step === 'payout') {
    return <StepPayout identityToken={identityToken} businessId={businessId} />
  }
  return <StepDone identityToken={identityToken} businessId={businessId} />
}

const RESTAURANT_TYPES = ['restaurant', 'fast_food', 'cafe', 'bar', 'lounge', 'bakery']

function StepProfile({
  identityToken,
  branchOf,
  branchOfName,
  onBusiness,
}: {
  identityToken: string
  branchOf?: string | null
  branchOfName?: string | null
  onBusiness: (id: string) => void
}) {
  const isBranch = Boolean(branchOf)
  const [businessName, setBusinessName] = useState(isBranch && branchOfName ? branchOfName : '')
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')
  const [copyMenu, setCopyMenu] = useState(true)
  const [copyTables, setCopyTables] = useState(false)
  const create = useCreateBusiness()

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (isBranch ? !location.trim() : !businessName.trim()) return
    create.mutate(
      isBranch
        ? {
            identityToken,
            businessName: businessName.trim() || (branchOfName ?? ''),
            copyFromBusinessId: branchOf as string,
            location: location.trim(),
            copyMenu,
            copyTables,
          }
        : { identityToken, businessName: businessName.trim(), type: type || undefined },
      { onSuccess: (b) => onBusiness(b.businessId) },
    )
  }
  const error = messageFor(create.error)

  if (isBranch) {
    return (
      <AuthCard
        title="Add a branch"
        subtitle={<>A new branch of <strong>{branchOfName}</strong>. We’ll copy its details; you set the location.</>}
      >
        <form onSubmit={submit} noValidate>
          <Stack gap={5}>
            <FormField label="Branch location" htmlFor="onb-loc" error={error}>
              <Input id="onb-loc" autoFocus value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Ibadan" />
            </FormField>
            {location.trim() ? (
              <Text size="body-sm" tone="text-muted">New name: <strong>{(businessName || branchOfName || '').trim()} {location.trim()}</strong></Text>
            ) : null}
            <Stack gap={2}>
              <label style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={copyMenu} onChange={(e) => setCopyMenu(e.target.checked)} />
                <Text as="span" size="body-sm">Copy the menu</Text>
              </label>
              <label style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={copyTables} onChange={(e) => setCopyTables(e.target.checked)} />
                <Text as="span" size="body-sm">Copy the tables & areas</Text>
              </label>
            </Stack>
            <Button type="submit" variant="primary" fullWidth loading={create.isPending} disabled={!location.trim()}>
              Create branch
            </Button>
          </Stack>
        </form>
      </AuthCard>
    )
  }

  return (
    <AuthCard title="Set up your restaurant" subtitle="Step 1 of 4 — the basics.">
      <form onSubmit={submit} noValidate>
        <Stack gap={5}>
          <FormField label="Restaurant name" htmlFor="onb-name" error={error}>
            <Input id="onb-name" autoFocus value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Item 7" />
          </FormField>
          <FormField label="Type" htmlFor="onb-type">
            <Select id="onb-type" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">Choose a type…</option>
              {RESTAURANT_TYPES.map((t) => (
                <option key={t} value={t}>{t.replace('_', ' ')}</option>
              ))}
            </Select>
          </FormField>
          <Button type="submit" variant="primary" fullWidth loading={create.isPending} disabled={!businessName.trim()}>
            Continue
          </Button>
        </Stack>
      </form>
    </AuthCard>
  )
}

function StepLocation({ identityToken, businessId }: { identityToken: string; businessId: string }) {
  const [stateCode, setStateCode] = useState('')
  const [lgaCode, setLgaCode] = useState('')
  const advance = useAdvanceStep()
  const lgaOptions = useMemo(() => lgasForState(stateCode), [stateCode])
  function submit(e: React.FormEvent) {
    e.preventDefault()
    // Location data would be persisted via the business profile call; here we record the step as done.
    advance.mutate({ identityToken, businessId, step: 'location' })
  }
  const error = messageFor(advance.error)
  return (
    <AuthCard title="Where are you?" subtitle="Step 2 of 4 — your main location.">
      <form onSubmit={submit} noValidate>
        <Stack gap={5}>
          <FormField label="State" htmlFor="onb-state" error={error}>
            <Select id="onb-state" value={stateCode} onChange={(e) => { setStateCode(e.target.value); setLgaCode('') }}>
              <option value="">Choose a state…</option>
              {NIGERIAN_STATES.map((s) => (
                <option key={s.code} value={s.code}>{stateName(s.code)}</option>
              ))}
            </Select>
          </FormField>
          <FormField label="LGA" htmlFor="onb-lga">
            <Select id="onb-lga" value={lgaCode} onChange={(e) => setLgaCode(e.target.value)} disabled={!stateCode}>
              <option value="">Choose an LGA…</option>
              {lgaOptions.map((l) => (
                <option key={l.code} value={l.code}>{lgaName(stateCode, l.code)}</option>
              ))}
            </Select>
          </FormField>
          <Button type="submit" variant="primary" fullWidth loading={advance.isPending}>
            Continue
          </Button>
        </Stack>
      </form>
    </AuthCard>
  )
}

function StepPlan({ identityToken, businessId }: { identityToken: string; businessId: string }) {
  const plansQ = useOnboardingPlans(identityToken)
  const subscribe = useSubscribe()
  const [planCode, setPlanCode] = useState('')
  const [cycle] = useState<'monthly' | 'quarterly' | 'annual'>('monthly')
  const [billingEmail, setBillingEmail] = useState('')

  const plans = plansQ.data?.plans ?? []
  const selected = planCode || plans[0]?.code || ''

  function startFreeMonth() {
    if (!billingEmail.trim() || !selected) return
    subscribe.mutate(
      { identityToken, businessId, planCode: selected, cycle, email: billingEmail.trim() },
      {
        onSuccess: (res) => {
          // In prod the hosted add-card page opens for the real card; in dev the mock tokenizes
          // synchronously (empty/mock URL) and the gate is already cleared. The parent progress query
          // re-fetches and routes to the payout step either way.
          if (res.hostedUrl && !res.hostedUrl.includes('mock')) {
            window.open(res.hostedUrl, '_blank', 'noopener')
          }
        },
      },
    )
  }

  const error = messageFor(plansQ.error) ?? messageFor(subscribe.error)

  if (plansQ.isLoading) {
    return (
      <AuthCard title="Choose your plan" subtitle="Step 3 of 4">
        <Flex justify="center"><Spinner size="lg" /></Flex>
      </AuthCard>
    )
  }

  return (
    <AuthCard title="Choose your plan" subtitle="Step 3 of 4 — start your free month. A card is required; you won’t be charged until it ends.">
      <Stack gap={5}>
        <Stack gap={2}>
          {plans.map((p) => {
            const price = p.prices[cycle] ?? 0
            const isSel = selected === p.code
            return (
              <button
                key={p.code}
                type="button"
                onClick={() => setPlanCode(p.code)}
                aria-pressed={isSel}
                style={{
                  width: '100%', textAlign: 'left', padding: '14px 16px', borderRadius: 12,
                  border: `1px solid ${isSel ? 'var(--color-brand)' : 'var(--color-border)'}`,
                  background: isSel ? 'var(--color-brand-muted)' : 'var(--color-panel)',
                  cursor: 'pointer', font: 'inherit', color: 'inherit',
                }}
              >
                <Flex justify="between" align="center">
                  <Text as="span" weight="semibold">{p.name}</Text>
                  <Text as="span" tone="text-muted" size="body-sm">
                    ₦{(price / 100).toLocaleString()} / mo
                  </Text>
                </Flex>
              </button>
            )
          })}
        </Stack>
        <FormField label="Billing email" htmlFor="onb-billing-email">
          <Input id="onb-billing-email" type="email" value={billingEmail} onChange={(e) => setBillingEmail(e.target.value)} placeholder="billing@restaurant.ng" />
        </FormField>
        {error ? <Text tone="text-danger" size="body-sm" role="alert">{error}</Text> : null}
        <Button variant="primary" fullWidth loading={subscribe.isPending} disabled={!billingEmail.trim() || !selected} onClick={startFreeMonth}>
          Start free month
        </Button>
      </Stack>
    </AuthCard>
  )
}

function StepPayout({ identityToken, businessId }: { identityToken: string; businessId: string }) {
  const advance = useAdvanceStep()
  return (
    <AuthCard title="Get paid" subtitle="Step 4 of 4 — add a payout account (you can skip this).">
      <Stack gap={5}>
        <Text tone="text-muted" size="body-sm">
          Add a bank account to receive your payouts. You can do this later from Settings.
        </Text>
        <Button variant="primary" fullWidth loading={advance.isPending} onClick={() => advance.mutate({ identityToken, businessId, step: 'payout' })}>
          Add payout account
        </Button>
        <Flex justify="center">
          <Button variant="ghost" size="sm" onClick={() => advance.mutate({ identityToken, businessId, step: 'payout' })}>
            Skip for now
          </Button>
        </Flex>
      </Stack>
    </AuthCard>
  )
}

function StepDone({ identityToken, businessId }: { identityToken: string; businessId: string }) {
  const complete = useCompleteOnboarding()
  const [done, setDone] = useState(false)
  function finish() {
    complete.mutate(
      { identityToken, businessId },
      {
        onSuccess: (res) => {
          setDone(true)
          const url = new URL(callbackUrlFor('owner'))
          url.searchParams.set('code', res.code)
          window.location.assign(url.toString())
        },
      },
    )
  }
  const error = messageFor(complete.error)
  return (
    <AuthCard title="You’re all set" subtitle="Your restaurant is ready.">
      <Stack gap={5}>
        {done ? (
          <Flex justify="center"><Spinner size="lg" /></Flex>
        ) : (
          <>
            {error ? <Text tone="text-danger" size="body-sm" role="alert">{error}</Text> : null}
            <Button variant="primary" fullWidth loading={complete.isPending} onClick={finish}>
              Go to my dashboard
            </Button>
          </>
        )}
      </Stack>
    </AuthCard>
  )
}

function messageFor(err: unknown): string | undefined {
  if (!err) return undefined
  if (err instanceof ApiError) return err.message
  return 'Something went wrong. Try again.'
}

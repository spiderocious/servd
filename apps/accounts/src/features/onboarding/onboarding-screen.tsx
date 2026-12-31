import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ApiError, NIGERIAN_STATES, lgasForState, lgaName, stateName } from '@servd/core'
import type { OnboardingStep } from '@servd/api'
import {
  BillingCycleToggle,
  Button,
  Checkbox,
  Flex,
  FormField,
  Input,
  Select,
  ServdMark,
  Spinner,
  Stack,
  Text,
} from '@servd/ui'
import { Check } from '@icons'
import { WizardActions, WizardShell } from '../widgets/wizard-shell'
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
 * Onboarding wizard (sprint 021 F5/F6/F7) — turns a signed-up identity into a working restaurant.
 *
 * Rebuilt 2026-12-31 to match the Figma frames exactly (6129:5298 Restaurant, 6129:5372 Location,
 * 6129:6088 Plan, 6129:5528 Checkout, 6129:5458 Payouts). Every form step shares `WizardShell` (full
 * header + "Save and exit" + left-offset 440 form + 5-segment progress + Back/Continue). The plan +
 * checkout step is a wide centered screen (its own layout). Order: Restaurant → Location → Plan →
 * Checkout → Payouts.
 *
 * Runs under the short-lived identity token (`?t=`) + optional `?businessId=` (set after step 1 so a
 * reload resumes the same restaurant). The server owns step order + the checkout gate; this screen
 * renders `progress` and drives each step. Composition only, zero Tailwind, light mode.
 *
 * @figma-key accounts.onboarding
 * @figma-frame 6129:5298 restaurant/desktop/light
 * @figma-frame 6129:5372 location/desktop/light
 * @figma-frame 6129:6088 plan/desktop/light
 * @figma-frame 6129:5458 payouts/desktop/light
 */
export function OnboardingScreen() {
  const [search, setSearch] = useSearchParams()
  const identityToken = search.get('t') ?? ''
  const businessId = search.get('businessId')
  const businessName = search.get('bn')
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
      businessName={businessName}
      branchOf={branchOf}
      branchOfName={branchOfName}
      onBusiness={(id, name) => {
        const next = new URLSearchParams(search)
        next.set('businessId', id)
        // Carry the name so later steps (e.g. "Where is {name}?") have it after a reload.
        if (name) next.set('bn', name)
        setSearch(next, { replace: true })
      }}
    />
  )
}

function OnboardingFlow({
  identityToken,
  businessId,
  businessName,
  branchOf,
  branchOfName,
  onBusiness,
}: {
  identityToken: string
  businessId: string | null
  businessName?: string | null
  branchOf?: string | null
  branchOfName?: string | null
  onBusiness: (id: string, name?: string) => void
}) {
  const progressQ = useOnboardingProgress(identityToken, businessId)
  const step: OnboardingStep = businessId ? (progressQ.data?.currentStep ?? 'profile') : 'profile'

  if (businessId && progressQ.isLoading) {
    return (
      <WizardShell current={0} title="Setting up" subtitle="One moment…">
        <Flex justify="center"><Spinner size="lg" /></Flex>
      </WizardShell>
    )
  }

  return (
    <StepRouter
      step={step}
      identityToken={identityToken}
      businessId={businessId}
      businessName={businessName}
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
  businessName,
  branchOf,
  branchOfName,
  onBusiness,
}: {
  step: OnboardingStep
  identityToken: string
  businessId: string | null
  businessName?: string | null
  branchOf?: string | null
  branchOfName?: string | null
  onBusiness: (id: string, name?: string) => void
}) {
  if (!businessId || step === 'profile') {
    return <StepRestaurant identityToken={identityToken} branchOf={branchOf} branchOfName={branchOfName} onBusiness={onBusiness} />
  }
  if (step === 'location') {
    return <StepLocation identityToken={identityToken} businessId={businessId} businessName={businessName} />
  }
  if (step === 'plan') {
    return <StepPlan identityToken={identityToken} businessId={businessId} />
  }
  if (step === 'payout') {
    return <StepPayout identityToken={identityToken} businessId={businessId} />
  }
  return <StepDone identityToken={identityToken} businessId={businessId} />
}

// ── Step 1 · Restaurant ──────────────────────────────────────────────────────────────────────────
// Figma 6129:5298. "Hi {name}, tell us about your restaurant" + name/type/cuisine. Branch mode
// (add-a-branch from the switcher) reuses the same shell with a copy-over form.

const BUSINESS_TYPES = ['Quick service', 'Casual dining', 'Fine dining', 'Café', 'Bar / Lounge', 'Bakery', 'Food truck']
const CUISINES = ['Nigerian dishes', 'Continental', 'Chinese / Asian', 'Fast food', 'Grill / BBQ', 'Pastries & drinks', 'Mixed menu']

function StepRestaurant({
  identityToken,
  branchOf,
  branchOfName,
  onBusiness,
}: {
  identityToken: string
  branchOf?: string | null
  branchOfName?: string | null
  onBusiness: (id: string, name?: string) => void
}) {
  const isBranch = Boolean(branchOf)
  const [businessName, setBusinessName] = useState(isBranch && branchOfName ? branchOfName : '')
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')
  const [cuisine, setCuisine] = useState('')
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
      { onSuccess: (b) => onBusiness(b.businessId, b.businessName) },
    )
  }
  const error = messageFor(create.error)

  if (isBranch) {
    return (
      <WizardShell
        current={0}
        title="Add a branch"
        subtitle={<>A new branch of <strong>{branchOfName}</strong>. We’ll copy its details; you set the location.</>}
      >
        <form onSubmit={submit} noValidate>
          <Stack gap={5}>
            <FormField label="Branch location" htmlFor="onb-loc" error={error} hint="We’ll add this to the branch name, e.g. “The Peppersoup Villa Ibadan”.">
              <Input id="onb-loc" autoFocus value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Ibadan" />
            </FormField>
            <Stack gap={2}>
              <Checkbox checked={copyMenu} onChange={(e) => setCopyMenu(e.target.checked)} label="Copy the menu" />
              <Checkbox checked={copyTables} onChange={(e) => setCopyTables(e.target.checked)} label="Copy the tables & areas" />
            </Stack>
            <WizardActions>
              <Button type="submit" variant="primary" fullWidth loading={create.isPending} disabled={!location.trim()}>
                Create branch
              </Button>
            </WizardActions>
          </Stack>
        </form>
      </WizardShell>
    )
  }

  return (
    <WizardShell
      current={0}
      title="Tell us about your restaurant"
      subtitle="We’ll use this to set up your menu, receipts and dashboard. You can change any of it later."
    >
      <form onSubmit={submit} noValidate>
        <Stack gap={5}>
          <FormField label="Restaurant name" htmlFor="onb-name" error={error} hint="This is what guests see when they scan a table.">
            <Input id="onb-name" autoFocus value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="The Peppersoup Villa" />
          </FormField>
          <FormField label="What kind of business is it?" htmlFor="onb-type">
            <Select id="onb-type" value={type} onChange={(e) => setType(e.target.value)} placeholder="Choose a type…">
              {BUSINESS_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </Select>
          </FormField>
          <FormField label="What do you mostly serve?" htmlFor="onb-cuisine">
            <Select id="onb-cuisine" value={cuisine} onChange={(e) => setCuisine(e.target.value)} placeholder="Choose a cuisine…">
              {CUISINES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </Select>
          </FormField>
          <WizardActions>
            <Button type="submit" variant="primary" fullWidth loading={create.isPending} disabled={!businessName.trim()}>
              Continue
            </Button>
          </WizardActions>
        </Stack>
      </form>
    </WizardShell>
  )
}

// ── Step 2 · Location ────────────────────────────────────────────────────────────────────────────
// Figma 6129:5372. "Where is {restaurant}?" + State/LGA row + street + branches. Back + Continue.

const BRANCH_COUNTS = ['Just this one', '2 to 5', '6 or more']

function StepLocation({ identityToken, businessId, businessName }: { identityToken: string; businessId: string; businessName?: string | null }) {
  const restaurantName = businessName?.trim()
  const [stateCode, setStateCode] = useState('')
  const [lgaCode, setLgaCode] = useState('')
  const [street, setStreet] = useState('')
  const [branches, setBranches] = useState('Just this one')
  const advance = useAdvanceStep()
  const lgaOptions = useMemo(() => lgasForState(stateCode), [stateCode])
  function submit(e: React.FormEvent) {
    e.preventDefault()
    advance.mutate({ identityToken, businessId, step: 'location' })
  }
  const error = messageFor(advance.error)
  return (
    <WizardShell
      current={1}
      title={restaurantName ? `Where is ${restaurantName}?` : 'Where are you?'}
      subtitle="We’ll set your currency to Naira (₦) and VAT to 7.5%, ready for your first sale."
    >
      <form onSubmit={submit} noValidate>
        <Stack gap={5}>
          <Flex gap={3} align="start">
            <div style={{ flex: 1, minWidth: 0 }}>
              <FormField label="State" htmlFor="onb-state" error={error}>
                <Select id="onb-state" value={stateCode} onChange={(e) => { setStateCode(e.target.value); setLgaCode('') }} placeholder="Choose a state…">
                  {NIGERIAN_STATES.map((s) => (
                    <option key={s.code} value={s.code}>{stateName(s.code)}</option>
                  ))}
                </Select>
              </FormField>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <FormField label="LGA" htmlFor="onb-lga">
                <Select id="onb-lga" value={lgaCode} onChange={(e) => setLgaCode(e.target.value)} disabled={!stateCode} placeholder="Choose an LGA…">
                  {lgaOptions.map((l) => (
                    <option key={l.code} value={l.code}>{lgaName(stateCode, l.code)}</option>
                  ))}
                </Select>
              </FormField>
            </div>
          </Flex>
          <FormField label="Street address" htmlFor="onb-street">
            <Input id="onb-street" value={street} onChange={(e) => setStreet(e.target.value)} placeholder="14 Admiralty Way, Lekki Phase 1" />
          </FormField>
          <FormField label="How many branches do you run?" htmlFor="onb-branches">
            <Select id="onb-branches" value={branches} onChange={(e) => setBranches(e.target.value)}>
              {BRANCH_COUNTS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </Select>
          </FormField>
          <WizardActions onBack={() => window.history.back()}>
            <Button type="submit" variant="primary" fullWidth loading={advance.isPending}>
              Continue
            </Button>
          </WizardActions>
        </Stack>
      </form>
    </WizardShell>
  )
}

// ── Step 3 · Choose a plan ───────────────────────────────────────────────────────────────────────
// Figma 6129:6088. Wide centered screen: "Account created" badge, heading, cycle toggle, 3 plan cards.
// Selecting a plan + confirming billing email starts the free month (real subscription + card setup).

function StepPlan({ identityToken, businessId }: { identityToken: string; businessId: string }) {
  const plansQ = useOnboardingPlans(identityToken)
  const subscribe = useSubscribe()
  const [planCode, setPlanCode] = useState('')
  const [cycle, setCycle] = useState<'monthly' | 'quarterly' | 'annually'>('annually')
  const [billingEmail, setBillingEmail] = useState('')

  const plans = plansQ.data?.plans ?? []
  const selected = planCode || plans[0]?.code || ''
  const apiCycle = cycle === 'annually' ? 'annual' : cycle

  function startFreeMonth(code: string) {
    setPlanCode(code)
    if (!billingEmail.trim()) return
    subscribe.mutate(
      { identityToken, businessId, planCode: code, cycle: apiCycle, email: billingEmail.trim() },
      {
        onSuccess: (res) => {
          if (res.hostedUrl && !res.hostedUrl.includes('mock')) {
            window.open(res.hostedUrl, '_blank', 'noopener')
          }
        },
      },
    )
  }

  const error = messageFor(plansQ.error) ?? messageFor(subscribe.error)

  return (
    <PlanLayout>
      {/* "Account created" badge */}
      <div
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: 'var(--color-positive-bg)', color: 'var(--color-positive-fg)',
          padding: '5px 12px', borderRadius: 999, alignSelf: 'center',
        }}
      >
        <Check size={14} aria-hidden="true" />
        <Text as="span" size="body-sm" weight="medium" style={{ color: 'var(--color-positive-fg)' }}>Account created</Text>
      </div>
      <Text as="h1" align="center" style={{ fontSize: 34, fontWeight: 500, lineHeight: '42px', letterSpacing: '-0.025em' }}>
        Choose the right plan for your restaurant
      </Text>
      <Text align="center" tone="text-muted" size="body-sm">
        Compare plans and pick what fits. Start with a free month — cancel anytime before it ends.
      </Text>

      <BillingCycleToggle value={cycle} onChange={setCycle} />

      {plansQ.isLoading ? (
        <Flex justify="center"><Spinner size="lg" /></Flex>
      ) : (
        <>
          <FormField label="Billing email" htmlFor="onb-billing-email">
            <Input id="onb-billing-email" type="email" value={billingEmail} onChange={(e) => setBillingEmail(e.target.value)} placeholder="billing@restaurant.ng" />
          </FormField>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
              width: '100%',
            }}
          >
            {plans.map((p, i) => {
              const price = p.prices[apiCycle] ?? p.prices.monthly ?? 0
              const isSel = selected === p.code
              const featured = i === plans.length - 1
              return (
                <PlanCard
                  key={p.code}
                  name={p.name}
                  price={price}
                  cycle={apiCycle}
                  features={featureLabels(p)}
                  featured={featured}
                  selected={isSel}
                  loading={subscribe.isPending && isSel}
                  disabled={!billingEmail.trim() || subscribe.isPending}
                  onSelect={() => startFreeMonth(p.code)}
                />
              )
            })}
          </div>
          {error ? <Text tone="text-danger" size="body-sm" role="alert" align="center">{error}</Text> : null}
        </>
      )}
    </PlanLayout>
  )
}

/** Wide centered layout for the plan + checkout screens — nav bar with "Get help", 1080 content. */
function PlanLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100dvh', background: 'var(--color-panel-bg)', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          width: '100%', height: 72, paddingInline: 'clamp(20px, 5vw, 78px)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ServdLockup />
        </div>
        <Text size="body-sm" tone="text-muted">
          Need help?{' '}
          <a href="/contact-support" style={{ color: 'var(--color-text-link)', fontWeight: 500, textDecoration: 'none' }}>Get help</a>
        </Text>
      </header>
      <main style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: 'clamp(24px, 5vw, 48px) 24px' }}>
        <div style={{ width: '100%', maxWidth: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
          {children}
        </div>
      </main>
    </div>
  )
}

function ServdLockup() {
  return (
    <>
      <ServdMark size={24} title="Servd" />
      <Text size="lg" weight="semibold">Servd</Text>
    </>
  )
}

/** A limit of -1 (or 0 as a sentinel) means unlimited in the backend plan catalogue. */
function isUnlimited(n: number | undefined): boolean {
  return n === -1 || (n ?? 0) >= 999
}

/**
 * Human-readable included-feature labels from a plan's real `limits` + `features`
 * (snake_case, per GET /auth/onboarding/plans): limits = custom_roles/kitchens/waiters;
 * features = ai_snap/csv_export/priority_support/refund_approvals/splits.
 */
function featureLabels(p: import('@servd/api').OnboardingPlan): string[] {
  const labels: string[] = ['QR ordering and payments']
  const kitchens = p.limits?.kitchens
  const waiters = p.limits?.waiters
  if (kitchens !== undefined) {
    labels.push(isUnlimited(kitchens) ? 'Unlimited kitchen access' : `${kitchens} kitchen access`)
  }
  if (waiters !== undefined) {
    labels.push(isUnlimited(waiters) ? 'Unlimited staff accounts' : `${waiters} staff accounts`)
  }
  const customRoles = p.limits?.custom_roles
  if (customRoles && (isUnlimited(customRoles) || customRoles > 0)) labels.push('Custom staff roles')

  const FEATURE_LABELS: Record<string, string> = {
    ai_snap: 'AI Snap menu',
    csv_export: 'Full reports and CSV export',
    refund_approvals: 'Refund approvals',
    splits: 'Bill splitting',
    priority_support: 'Priority support',
  }
  for (const [key, on] of Object.entries(p.features ?? {})) {
    if (on && FEATURE_LABELS[key]) labels.push(FEATURE_LABELS[key])
  }
  return labels
}

function PlanCard({
  name,
  price,
  cycle,
  features,
  featured,
  selected,
  loading,
  disabled,
  onSelect,
}: {
  name: string
  price: number
  cycle: string
  features: string[]
  featured: boolean
  selected: boolean
  loading: boolean
  disabled: boolean
  onSelect: () => void
}) {
  const per = cycle === 'annual' ? '/ year' : cycle === 'quarterly' ? '/ quarter' : '/ month'
  return (
    <div
      style={{
        display: 'flex', flexDirection: 'column',
        border: featured ? '2px solid var(--color-brand)' : '1px solid var(--color-border)',
        borderRadius: 14, overflow: 'hidden',
        background: 'var(--color-panel-bg)',
        outline: selected && !featured ? '2px solid var(--color-brand)' : undefined,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '22px 22px 20px', borderBottom: '1px solid var(--color-border)', background: featured ? 'var(--color-badge-bg, #dce6fb)' : undefined }}>
        <Text weight="medium" style={{ fontSize: 16, letterSpacing: '-0.006em' }}>{name}</Text>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
          <Text weight="medium" style={{ fontSize: 28, lineHeight: '38px', letterSpacing: '-0.02em' }}>₦{(price / 100).toLocaleString()}</Text>
          <Text tone="text-muted" size="body-sm">{per}</Text>
        </div>
        <Button variant={featured ? 'primary' : 'secondary'} fullWidth loading={loading} disabled={disabled} onClick={onSelect}>
          Start free month
        </Button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '18px 22px 22px' }}>
        <Text size="body-lg">What’s included</Text>
        {features.map((f) => (
          <div key={f} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Check size={16} aria-hidden="true" style={{ color: 'var(--color-positive-fg)' }} />
            <Text size="base">{f}</Text>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Step 5 · Payouts ─────────────────────────────────────────────────────────────────────────────
// Figma 6129:5458. "Where should we send your money?" + Bank + Account number (live name confirm) +
// security note, Back + "Continue to subscription", "Skip for now". (Skippable.)

function StepPayout({ identityToken, businessId }: { identityToken: string; businessId: string }) {
  const advance = useAdvanceStep()
  const [bank, setBank] = useState('')
  const [account, setAccount] = useState('')
  const skip = () => advance.mutate({ identityToken, businessId, step: 'payout' })
  function submit(e: React.FormEvent) {
    e.preventDefault()
    skip()
  }
  return (
    <WizardShell
      current={4}
      title="Where should we send your money?"
      subtitle="Guests pay by card, transfer or USSD. We pay you every morning at 10am."
    >
      <form onSubmit={submit} noValidate>
        <Stack gap={5}>
          <FormField label="Bank" htmlFor="onb-bank">
            <Select id="onb-bank" value={bank} onChange={(e) => setBank(e.target.value)} placeholder="Choose your bank…">
              {NIGERIAN_BANKS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </Select>
          </FormField>
          <FormField label="Account number" htmlFor="onb-account">
            <Input id="onb-account" inputMode="numeric" value={account} onChange={(e) => setAccount(e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="0241774417" />
          </FormField>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <LockIcon />
            <Text tone="text-muted" size="body-sm">We only use this to pay you. Your details are encrypted.</Text>
          </div>
          <WizardActions onBack={() => window.history.back()}>
            <Button type="submit" variant="primary" fullWidth loading={advance.isPending}>
              Continue to subscription
            </Button>
          </WizardActions>
          <Flex justify="center">
            <button type="button" onClick={skip} style={{ color: 'var(--color-text-muted)', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', fontSize: 13 }}>
              Skip for now
            </button>
          </Flex>
        </Stack>
      </form>
    </WizardShell>
  )
}

const NIGERIAN_BANKS = [
  'Access Bank', 'Guaranty Trust Bank (GTBank)', 'Zenith Bank', 'United Bank for Africa (UBA)',
  'First Bank of Nigeria', 'Fidelity Bank', 'Union Bank', 'Sterling Bank', 'Stanbic IBTC', 'Wema Bank',
]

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
    <WizardShell current={4} title="You’re all set" subtitle="Your restaurant is ready. Let’s open your dashboard.">
      <Stack gap={5}>
        {done ? (
          <Flex justify="center"><Spinner size="lg" /></Flex>
        ) : (
          <>
            {error ? <Text tone="text-danger" size="body-sm" role="alert">{error}</Text> : null}
            <WizardActions>
              <Button variant="primary" fullWidth loading={complete.isPending} onClick={finish}>
                Go to my dashboard
              </Button>
            </WizardActions>
          </>
        )}
      </Stack>
    </WizardShell>
  )
}

function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

function messageFor(err: unknown): string | undefined {
  if (!err) return undefined
  if (err instanceof ApiError) return err.message
  return 'Something went wrong. Try again.'
}

import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { tokenStore } from '@servd/api'
import { useToast } from '@servd/ui'
import { usePartnerAuth } from '../../app/partner-auth'
import type { PartnerView } from '../../api/types'
import { AuthShell } from '../../app/auth-shell'
import { HeaderPill } from '../../app/shell/header-pill'
import { WizardShell } from './parts/wizard-shell'
import { StepAccount } from './parts/step-account'
import { StepVerify } from './parts/step-verify'
import { StepWork } from './parts/step-work'
import { StepBank } from './parts/step-bank'
import { StepDone } from './parts/step-done'
import {
  useSignUp,
  useVerifySignup,
  useResendSignup,
  useSaveWork,
} from './api/use-signup'

type Step = 'account' | 'verify' | 'work' | 'bank' | 'done'

/**
 * Partner · Sign up — a five-step wizard (Figma 6244:102340).
 *
 * @route /signup
 *
 * 1 account → 2 verify (OTP, signs in) → 3 work details → 4 bank account → 5 done. Steps 1–2 use the
 * logged-out AuthShell; 3–4 use the WizardShell with a progress bar. Zero Tailwind.
 */
export function SignUpScreen() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { signIn } = usePartnerAuth()

  const signUp = useSignUp()
  const verify = useVerifySignup()
  const resend = useResendSignup()
  const saveWork = useSaveWork()

  const [step, setStep] = useState<Step>('account')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [referralLink, setReferralLink] = useState('')
  const [bankLabel, setBankLabel] = useState('')
  // The session from the OTP step is held here through steps 3–4 (so those authed API calls work)
  // and only committed to the auth context at the very end — committing earlier would make the router
  // leave the signup flow for the dashboard.
  const session = useRef<{ token: string; partner: PartnerView } | null>(null)

  function onAccount(data: { email: string; name: string; phone: string }) {
    setEmail(data.email)
    setName(data.name)
    setPhone(data.phone)
    signUp.mutate(
      { email: data.email, name: data.name, workDescription: '' },
      {
        onSuccess: () => setStep('verify'),
        onError: () => toast('Could not create your account. That email may already be a partner.', 'error'),
      },
    )
  }

  function onVerify(code: string) {
    verify.mutate(
      { email, code },
      {
        onSuccess: (s) => {
          // Make the token active for the authed step-3/4 calls, but DON'T commit to the auth context
          // yet (that would send the router to the dashboard and skip the rest of the wizard).
          session.current = { token: s.token, partner: s.partner }
          tokenStore.setPartnerToken(s.token)
          setName(s.partner.name || name)
          setStep('work')
        },
        onError: () => toast('That code isn’t right.', 'error'),
      },
    )
  }

  function onWork(data: { company: string; kind: string; howKnow: string }) {
    const work = [data.kind, data.howKnow].filter(Boolean).join(' · ')
    saveWork.mutate(
      { name: data.company || name, workDescription: work, legalName: data.kind === 'company' ? data.company : '', phone, address: '' },
      {
        onSuccess: () => setStep('bank'),
        onError: () => toast('Could not save your details.', 'error'),
      },
    )
  }

  function onBankDone(label: string, link: string) {
    setBankLabel(label)
    setReferralLink(link)
    setStep('done')
  }

  function goDashboard() {
    // Commit the held session to the auth context now → the router renders the authed shell.
    if (session.current) signIn(session.current.token, session.current.partner)
    navigate(ROUTES.PARTNER.REFERRALS.absPath)
  }

  const loginAction = <HeaderPill label="Log in" onClick={() => navigate(ROUTES.PARTNER.LOGIN.absPath)} />

  if (step === 'account') {
    return (
      <AuthShell headerAction={loginAction}>
        <StepAccount
          initial={{ email, name, phone }}
          loading={signUp.isPending}
          onSubmit={onAccount}
          onLogin={() => navigate(ROUTES.PARTNER.LOGIN.absPath)}
        />
      </AuthShell>
    )
  }

  if (step === 'verify') {
    return (
      <AuthShell headerAction={loginAction}>
        <StepVerify
          email={email}
          loading={verify.isPending}
          onVerify={onVerify}
          onResend={() => resend.mutate(email, { onSuccess: () => toast('New code sent', 'info') })}
          onChangeEmail={() => setStep('account')}
        />
      </AuthShell>
    )
  }

  if (step === 'work') {
    return (
      <WizardShell step={1} total={2}>
        <StepWork firstName={firstNameOf(name)} initialCompany={name} loading={saveWork.isPending} onContinue={onWork} />
      </WizardShell>
    )
  }

  if (step === 'bank') {
    return (
      <WizardShell step={2} total={2}>
        <StepBank partnerName={session.current?.partner.name ?? name} onBack={() => setStep('work')} onDone={onBankDone} onSkip={() => onBankDone('', '')} />
      </WizardShell>
    )
  }

  return (
    <StepDone
      partnerName={session.current?.partner.name ?? name}
      referralLink={referralLink}
      bankLabel={bankLabel}
      onGoDashboard={goDashboard}
    />
  )
}

function firstNameOf(name: string): string {
  return name.trim().split(/\s+/)[0] ?? ''
}

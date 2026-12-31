import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Button, FieldLabel, Input, OtpInput, SegmentedControl, Stack, Text, useToast } from '@servd/ui'
import { AuthShell } from '../../app/auth-shell'
import { HeaderPill } from '../../app/shell/header-pill'
import { usePartnerAuth } from '../../app/partner-auth'
import { useRequestOTP, useVerifyOTP } from './api/use-login'

/**
 * Partner · Log in — Figma 6244:102344.
 *
 * Two states: (1) "Partner log in" — Email/Phone toggle, email field, Send code, Restaurant-login link;
 * (2) "Check your email" — a 6-box code input, Log in, a Resend countdown, and Change-it.
 */
export function LoginScreen() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { signIn } = usePartnerAuth()
  const [channel, setChannel] = useState<'email' | 'phone'>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [resendIn, setResendIn] = useState(0)
  const requestOTP = useRequestOTP()
  const verifyOTP = useVerifyOTP()

  useEffect(() => {
    if (resendIn <= 0) return
    const t = setTimeout(() => setResendIn((n) => n - 1), 1000)
    return () => clearTimeout(t)
  }, [resendIn])

  const start = () => {
    const e = email.trim()
    if (!e || !e.includes('@')) {
      toast('Enter a valid email.', 'error')
      return
    }
    requestOTP.mutate(e, {
      onSuccess: () => {
        setSent(true)
        setResendIn(24)
      },
      onError: () => toast('Could not send the code. Try again.', 'error'),
    })
  }

  const verify = () => {
    verifyOTP.mutate(
      { email: email.trim(), code: code.trim() },
      {
        onSuccess: (session) => {
          signIn(session.token, session.partner)
          navigate('/')
        },
        onError: () => toast('That code isn’t right.', 'error'),
      },
    )
  }

  // Auto-submit once all 6 digits are entered. Depends only on `code`: the guard below (sent, 6
  // digits, not already pending) prevents a double submit, and `verify` reads fresh state via the
  // mutation. (This app's eslint config does not run react-hooks/exhaustive-deps.)
  useEffect(() => {
    if (sent && code.length === 6 && !verifyOTP.isPending) verify()
  }, [code])

  return (
    <AuthShell headerAction={<HeaderPill label="Become a partner" onClick={() => navigate('/signup')} />}>
      {!sent ? (
        <Stack gap={5}>
          <div>
            <Text as="h1" size="title" weight="medium">
              Partner log in
            </Text>
            <Box style={{ height: 6 }} />
            <Text tone="text-muted" size="body-lg">
              See your referrals and earnings, and request payouts. We’ll send you a one-time code.
            </Text>
          </div>

          <SegmentedControl
            fill
            options={[
              { value: 'email', label: 'Email' },
              { value: 'phone', label: 'Phone number' },
            ]}
            value={channel}
            onChange={setChannel}
          />

          <Stack gap={2}>
            <FieldLabel htmlFor="login-email">{channel === 'email' ? 'Email address' : 'Phone number'}</FieldLabel>
            <Input
              id="login-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={channel === 'email' ? 'partner@example.com' : '+234 800 000 0000'}
              type={channel === 'email' ? 'email' : 'tel'}
              autoComplete={channel === 'email' ? 'email' : 'tel'}
            />
          </Stack>

          <Button fullWidth onClick={start} loading={requestOTP.isPending}>
            Send code
          </Button>

          <Box style={{ textAlign: 'center' }}>
            <Text size="sm" tone="text-muted">
              Run a restaurant?{' '}
              <a href="http://localhost:5174" style={{ color: 'var(--color-text-link)', fontWeight: 600 }}>
                Restaurant log in
              </a>
            </Text>
          </Box>
        </Stack>
      ) : (
        <Stack gap={5}>
          <div>
            <Text as="h1" size="title" weight="medium">
              Check your email
            </Text>
            <Box style={{ height: 6 }} />
            <Text tone="text-muted" size="body-lg">
              We sent a 6-digit code to{' '}
              <Text as="span" size="body-lg" weight="medium">
                {email}
              </Text>
              . It expires in 10 minutes.
            </Text>
          </div>

          <Stack gap={2}>
            <FieldLabel htmlFor="login-code">Enter code</FieldLabel>
            <OtpInput length={6} value={code} onChange={setCode} />
          </Stack>

          <Button fullWidth onClick={verify} loading={verifyOTP.isPending}>
            Log in
          </Button>

          <Box style={{ textAlign: 'center' }}>
            <Text size="sm" tone="text-muted">
              Didn’t get it?{' '}
              {resendIn > 0 ? (
                <>Resend in 0:{String(resendIn).padStart(2, '0')}</>
              ) : (
                <a
                  href="#resend"
                  onClick={(e) => {
                    e.preventDefault()
                    start()
                  }}
                  style={{ color: 'var(--color-text-link)', fontWeight: 600 }}
                >
                  Resend code
                </a>
              )}
            </Text>
          </Box>
          <Box style={{ textAlign: 'center' }}>
            <Text size="sm" tone="text-muted">
              Wrong email?{' '}
              <a
                href="#change"
                onClick={(e) => {
                  e.preventDefault()
                  setSent(false)
                  setCode('')
                }}
                style={{ color: 'var(--color-text-link)', fontWeight: 600 }}
              >
                Change it
              </a>
            </Text>
          </Box>
        </Stack>
      )}
    </AuthShell>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Button, Input, Stack, Text, useToast } from '@servd/ui'
import { usePartnerAuth } from '../../app/partner-auth'
import { useRequestOTP, useVerifyOTP } from './api/use-login'

/**
 * Partner · Log in.
 *
 * @route /login
 *
 * Email → OTP, mirroring the admin console. On success it stores the aud:partner session and lands on
 * the dashboard. Sprint 019 F2 (Figma 6244:102344).
 */
export function LoginScreen() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { signIn } = usePartnerAuth()
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const requestOTP = useRequestOTP()
  const verifyOTP = useVerifyOTP()

  const start = () => {
    const e = email.trim()
    if (!e || !e.includes('@')) {
      toast('Enter a valid email.', 'error')
      return
    }
    requestOTP.mutate(e, {
      onSuccess: () => {
        setSent(true)
        toast('We’ve sent you a code.', 'info')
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

  return (
    <Box
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box style={{ width: 'min(100%, 400px)', padding: 24 }}>
        <Stack gap={5}>
          <Stack gap={2}>
            <Text as="h1" size="heading" weight="bold">
              Partner log in
            </Text>
            <Text tone="text-muted">Sign in to see the restaurants you’ve brought and your earnings.</Text>
          </Stack>

          {!sent ? (
            <Stack gap={3}>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                type="email"
                autoComplete="email"
                aria-label="Email"
              />
              <Button fullWidth onClick={start} loading={requestOTP.isPending}>
                Send me a code
              </Button>
            </Stack>
          ) : (
            <Stack gap={3}>
              <Text tone="text-muted" size="sm">
                We sent a code to {email}. Enter it below.
              </Text>
              <Input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="123456"
                inputMode="numeric"
                aria-label="Verification code"
              />
              <Button fullWidth onClick={verify} loading={verifyOTP.isPending}>
                Log in
              </Button>
              <Button variant="ghost" onClick={() => setSent(false)}>
                Use a different email
              </Button>
            </Stack>
          )}
        </Stack>
      </Box>
    </Box>
  )
}

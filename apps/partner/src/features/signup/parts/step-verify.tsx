import { useEffect, useState } from 'react'
import { Box, Button, OtpInput, Row, Stack, Text } from '@servd/ui'

interface StepVerifyProps {
  email: string
  loading: boolean
  onVerify: (code: string) => void
  onResend: () => void
  onChangeEmail: () => void
}

/** Step 2 — Check your email: a 6-digit code (auto-submits), resend countdown, change email. */
export function StepVerify({ email, loading, onVerify, onResend, onChangeEmail }: Readonly<StepVerifyProps>) {
  const [code, setCode] = useState('')
  const [resendIn, setResendIn] = useState(24)

  useEffect(() => {
    if (resendIn <= 0) return
    const t = setTimeout(() => setResendIn((n) => n - 1), 1000)
    return () => clearTimeout(t)
  }, [resendIn])

  // Auto-submit when the 6 digits are in.
  useEffect(() => {
    if (code.length === 6 && !loading) onVerify(code)
  }, [code])

  return (
    <Stack gap={5}>
      <div>
        <Text as="h1" size="title" weight="medium">
          Check your email
        </Text>
        <Box style={{ height: 6 }} />
        <Text size="body-lg" tone="text-muted">
          We sent a 6-digit code to{' '}
          <Text as="span" size="body-lg" weight="medium">
            {email}
          </Text>
          . It expires in 10 minutes.
        </Text>
      </div>

      <Stack gap={2}>
        <Text size="sm" weight="medium">
          Enter code
        </Text>
        <OtpInput length={6} value={code} onChange={setCode} disabled={loading} aria-label="Verification code" />
      </Stack>

      <Button fullWidth onClick={() => onVerify(code)} loading={loading} disabled={code.length !== 6}>
        Verify email
      </Button>

      <Row justify="center">
        <Text size="sm" tone="text-muted">
          Didn’t get it?{' '}
          {resendIn > 0 ? (
            <Text as="span" size="sm" weight="medium" tone="text-muted">
              Resend in 0:{String(resendIn).padStart(2, '0')}
            </Text>
          ) : (
            <button
              type="button"
              onClick={() => {
                onResend()
                setResendIn(24)
              }}
              style={{ border: 0, background: 'none', color: 'var(--color-brand)', fontWeight: 500, font: 'inherit', cursor: 'pointer' }}
            >
              Resend
            </button>
          )}
        </Text>
      </Row>
      <Row justify="center">
        <Text size="sm" tone="text-muted">
          Wrong email?{' '}
          <button
            type="button"
            onClick={onChangeEmail}
            style={{ border: 0, background: 'none', color: 'var(--color-brand)', fontWeight: 600, font: 'inherit', cursor: 'pointer' }}
          >
            Change it
          </button>
        </Text>
      </Row>
    </Stack>
  )
}

import { useEffect, useState } from 'react'
import { useLocation, useNavigate, Navigate } from 'react-router-dom'
import { ApiError, ROUTES } from '@servd/core'
import { Button, OtpInput, ResendTimer, Stack, Text } from '@servd/ui'
import { useAdminAuth } from '../../app/admin-auth'
import { useAdminLogin, useAdminVerify } from './api/use-auth'
import { AuthCard } from './widgets/auth-card'

/**
 * Admin · Verify (OTP code → session).
 *
 * @figma-screen Admin · OTP verify (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/verify
 *
 * Reads the email from the login step's router state, verifies the 6-digit code, stores the admin
 * session token, and lands on the ops dashboard. Renders OUTSIDE the admin shell. Deep-linking here
 * without an email bounces back to login.
 */
export function VerifyScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { signIn } = useAdminAuth()
  const verify = useAdminVerify()
  const resend = useAdminLogin()

  const email = (location.state as { email?: string } | null)?.email
  const [code, setCode] = useState('')
  const [secondsLeft, setSecondsLeft] = useState(30)

  // Tick the resend countdown down to zero; ResendTimer is presentational, the screen owns the clock.
  useEffect(() => {
    if (secondsLeft <= 0) return
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [secondsLeft])

  if (!email) {
    return <Navigate to={ROUTES.ADMIN.LOGIN.absPath} replace />
  }

  function submit(value: string) {
    verify.mutate(
      { email: email!, code: value },
      {
        onSuccess: (session) => {
          signIn(session.token, session.admin)
          navigate(ROUTES.ADMIN.DASHBOARD.absPath, { replace: true })
        },
      },
    )
  }

  function onChange(value: string) {
    setCode(value)
    if (value.length === 6) submit(value)
  }

  function handleResend() {
    resend.mutate({ email: email! })
    setSecondsLeft(30)
  }

  // An ApiError (wrong/expired code) shows its own message; a non-ApiError means the request never
  // reached the server (network/CORS/offline) — surface that so a dead connection doesn't look like a
  // rejected code.
  const error = verify.error
    ? verify.error instanceof ApiError
      ? verify.error.message
      : "Couldn't reach the server. Check your connection and try again."
    : undefined

  return (
    <AuthCard
      title="Enter your code"
      subtitle={
        <>
          We sent a 6-digit code to <Text as="span" weight="medium">{email}</Text>.
        </>
      }
      footer="The code expires in a few minutes."
    >
      <Stack gap={5} align="center">
        <OtpInput length={6} value={code} onChange={onChange} disabled={verify.isPending} error={error} />
        <Button
          variant="primary"
          fullWidth
          loading={verify.isPending}
          disabled={code.length < 6}
          onClick={() => submit(code)}
        >
          Verify &amp; sign in
        </Button>
        <ResendTimer secondsLeft={secondsLeft} onResend={handleResend} />
      </Stack>
    </AuthCard>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError, ROUTES } from '@servd/core'
import { Button, FormField, Input, Stack } from '@servd/ui'
import { Mail } from '@icons'
import { useAdminLogin } from './api/use-auth'
import { AuthCard } from './widgets/auth-card'

/**
 * Admin · Login (email → OTP start).
 *
 * @figma-screen Admin · Login (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/login
 *
 * Operators sign in with their email; the backend starts an OTP and we route to the verify screen,
 * carrying the email in router state. Renders OUTSIDE the admin shell.
 */
export function LoginScreen() {
  const navigate = useNavigate()
  const login = useAdminLogin()
  const [email, setEmail] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const value = email.trim()
    if (!value) return
    login.mutate(
      { email: value },
      {
        onSuccess: () => navigate(ROUTES.ADMIN.VERIFY.absPath, { state: { email: value } }),
      },
    )
  }

  // An ApiError (e.g. unknown email, rate limit) shows its own message; a non-ApiError means the
  // request never reached the server (network/CORS/offline) — surface that instead of leaving the form
  // looking inert after a failed submit.
  const error = login.error
    ? login.error instanceof ApiError
      ? login.error.message
      : "Couldn't reach the server. Check your connection and try again."
    : undefined

  return (
    <AuthCard
      title="Servd Admin"
      subtitle="Sign in to the platform operator console."
      footer="Access is limited to Servd staff."
    >
      <form onSubmit={submit} noValidate>
        <Stack gap={5}>
          <FormField label="Work email" htmlFor="admin-email" error={error}>
            <Input
              id="admin-email"
              type="email"
              autoComplete="email"
              autoFocus
              placeholder="you@servd.africa"
              value={email}
              leftElement={<Mail size={16} />}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormField>
          <Button type="submit" variant="primary" fullWidth loading={login.isPending} disabled={!email.trim()}>
            Send code
          </Button>
        </Stack>
      </form>
    </AuthCard>
  )
}

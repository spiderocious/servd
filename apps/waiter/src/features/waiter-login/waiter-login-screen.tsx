import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Avatar, Box, Center, Grid, Row, Stack, Text, useToast } from '@servd/ui'
import { ApiError, ROUTES, resolveError } from '@servd/core'
import { EP, apiClient, useAuth } from '@servd/api'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del']

/**
 * @figma-screen Waiter · Me · Session expired (PIN)
 * @figma-node   2239:2754 (mobile) / 2248:2772 (web)
 * @route /waiter/login
 *
 * The 4-digit PIN lock, reached from "Log out" or a timed-out session. Verifies against
 * POST /auth/pin/verify (mock accepts 4321). Ported from the old `waiter-login-screen.tsx` — same
 * keypad, dots, shake-on-wrong, and lock-after-too-many. Renders OUTSIDE the waiter shell.
 */
export function WaiterLoginScreen() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { user } = useAuth()
  const [pin, setPin] = useState('')
  const [wrong, setWrong] = useState(false)
  const [locked, setLocked] = useState(false)
  const [checking, setChecking] = useState(false)

  const name = user?.name ?? 'there'
  const firstName = name.split(' ')[0]

  const press = useCallback(
    (key: string) => {
      if (locked || checking) return
      if (key === 'del') {
        setPin((p) => (wrong ? '' : p.slice(0, -1)))
        setWrong(false)
        return
      }
      const next = wrong ? key : pin + key
      setWrong(false)
      setPin(next)
      if (next.length < 4) return
      setChecking(true)
      apiClient
        .post(EP.AUTH_PIN_VERIFY, { userId: user?.id ?? 'usr_me', pin: next })
        .then(() => {
          toast(`Welcome back, ${firstName}`, 'success')
          navigate(ROUTES.WAITER.CALLS.absPath)
        })
        .catch((err: unknown) => {
          if (err instanceof ApiError) {
            if (err.code === 'SV-AUTH-ERR-0106') setLocked(true)
            else setWrong(true)
            toast(resolveError(err).message, 'error')
          } else {
            // Network/CORS failure (not an ApiError): don't clear silently — tell the waiter the
            // sign-in couldn't reach the server so a dead connection doesn't look like a wrong PIN.
            toast("Couldn't reach the server. Check your connection and try again.", 'error')
          }
          setPin('')
        })
        .finally(() => setChecking(false))
    },
    [locked, checking, wrong, pin, user?.id, firstName, navigate, toast],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) press(e.key)
      else if (e.key === 'Backspace') press('del')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [press])

  const message = locked
    ? 'Too many wrong PINs. A manager has to unlock this device.'
    : wrong
      ? 'Wrong PIN. Try again.'
      : ''

  return (
    <Center style={{ minHeight: '100dvh', padding: 16 }}>
      <Stack gap={4} align="center" style={{ width: '100%', maxWidth: 360, textAlign: 'center' }}>
        <Avatar name={name} size="lg" tone="green" />
        <Text size="xl" weight="semibold">
          Welcome back, {firstName}
        </Text>
        <Text size="sm" tone="text-muted">
          The app locked while you were away. Enter your 4 digit PIN.
        </Text>

        {/* dots */}
        <Row gap={4} align="center" aria-label={`${pin.length} of 4 digits entered`}>
          {[0, 1, 2, 3].map((i) => (
            <Box
              key={i}
              radius="pill"
              bg={i < pin.length ? (wrong ? 'negative-bg' : 'brand') : undefined}
              border={i < pin.length ? undefined : 'border-strong'}
              style={{ width: 14, height: 14 }}
            />
          ))}
        </Row>

        <Box style={{ minHeight: 18 }}>
          {message && (
            <Text size="body-sm" weight="medium" tone="text-danger">
              {message}
            </Text>
          )}
        </Box>

        <Grid cols={3} gap={2} style={{ width: '100%', opacity: locked ? 0.5 : 1 }}>
          {KEYS.map((k, i) =>
            k === '' ? (
              <span key={`blank-${i}`} aria-hidden="true" />
            ) : (
              <Box
                key={k}
                as="button"
                onClick={() => press(k)}
                aria-label={k === 'del' ? 'Delete' : k}
                radius="card"
                bg={k === 'del' ? undefined : 'panel'}
                style={{ height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Text size={k === 'del' ? 'sm' : 'lg'} weight="medium">
                  {k === 'del' ? 'Delete' : k}
                </Text>
              </Box>
            ),
          )}
        </Grid>

        <Box
          as="button"
          onClick={() => navigate(ROUTES.WAITER.LOGIN.absPath)}
          style={{ background: 'none' }}
        >
          <Text size="sm" weight="semibold" tone="text-link">
            Not {firstName}? Switch user
          </Text>
        </Box>
      </Stack>
    </Center>
  )
}

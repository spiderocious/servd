import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Box, Button, Center, Row, Stack, Text } from '@servd/ui'
import { formatMoney } from '@servd/core'
import { apiClient, EP } from '@servd/api'

/**
 * @figma-screen Guest · Mock checkout (dev payment harness)
 * @figma-status no-design (dev-only stand-in for a provider's hosted checkout)
 * @route /mock-checkout
 *
 * Stands in for a real provider's hosted checkout. Reached only when a payment's hostedUrl is the
 * mock placeholder (https://mock.pay/<ref>), via the shared payment launcher. On "Pay", posts the
 * mock provider's webhook (POST /webhooks/mock) exactly as a real provider would; completion is never
 * marked client-side — order tracking picks up the result from the order/payment state by polling.
 * Ported from the old frontend `mock-checkout-screen.tsx`.
 */
export function MockCheckoutScreen() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const ref = params.get('ref') ?? ''
  const amountMinor = params.get('amount') ?? '0'
  const currency = params.get('currency') ?? 'NGN'
  const [method, setMethod] = useState<'card' | 'transfer'>('card')
  const [status, setStatus] = useState<'idle' | 'working' | 'done'>('idle')
  const [outcome, setOutcome] = useState<'success' | 'failed' | null>(null)

  async function complete(kind: 'charge.success' | 'charge.failed') {
    setStatus('working')
    try {
      await apiClient.post(
        EP.WEBHOOK_MOCK,
        { kind, reference: ref, amountMinor: Number(amountMinor), currency },
        { skipAuth: true },
      )
      setOutcome(kind === 'charge.success' ? 'success' : 'failed')
      setStatus('done')
    } catch {
      setOutcome('failed')
      setStatus('done')
    }
  }

  const amountLabel = formatMoney({ amount: amountMinor, currency, currencyCode: currency })

  if (!ref) {
    return (
      <Center style={{ minHeight: '100dvh', padding: 24, background: '#0b0b0b' }}>
        <Text size="sm" tone="text-on-dark" align="center">
          Missing payment reference. Go back and try again.
        </Text>
      </Center>
    )
  }

  return (
    <Center style={{ minHeight: '100dvh', padding: 16, background: '#0b0b0b' }}>
      <Box bg="panel" radius="drawer" p={6} style={{ width: '100%', maxWidth: 380 }}>
        <Stack gap={4}>
          <Stack gap={1} align="center">
            <Text size="xs" weight="semibold" tone="text-muted" style={{ textTransform: 'uppercase', letterSpacing: '0.6px' }}>
              Mock payment provider
            </Text>
            <Text size="body-sm" tone="text-muted">
              Ref {ref}
            </Text>
          </Stack>

          {status === 'done' ? (
            <Stack gap={3} align="center">
              <Text size="lg" weight="semibold">
                {outcome === 'success' ? 'Payment confirmed' : 'Payment failed'}
              </Text>
              <Text size="body-sm" tone="text-muted" align="center">
                {outcome === 'success'
                  ? 'Your payment went through. Head back and your order will update in a moment.'
                  : 'You can go back and try again.'}
              </Text>
              <Button variant="primary" size="md" fullWidth onClick={() => navigate(-1)}>
                Back to the app
              </Button>
            </Stack>
          ) : (
            <Stack gap={4}>
              <Text size="xl" weight="semibold" align="center">
                {amountLabel}
              </Text>
              <Row gap={2}>
                {(['card', 'transfer'] as const).map((m) => (
                  <Button
                    key={m}
                    variant={method === m ? 'primary' : 'secondary'}
                    size="sm"
                    fullWidth
                    onClick={() => setMethod(m)}
                  >
                    {m === 'card' ? 'Card' : 'Transfer'}
                  </Button>
                ))}
              </Row>
              <Stack gap={2}>
                <Button variant="primary" size="md" fullWidth loading={status === 'working'} onClick={() => complete('charge.success')}>
                  {status === 'working' ? 'Processing…' : `Pay ${amountLabel}`}
                </Button>
                <Button variant="ghost" size="sm" fullWidth disabled={status === 'working'} onClick={() => complete('charge.failed')}>
                  Simulate failure
                </Button>
              </Stack>
            </Stack>
          )}
        </Stack>
      </Box>
    </Center>
  )
}

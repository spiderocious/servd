import { formatMoney } from '@servd/core'
import { Box, Divider, Row, Spacer, Stack, Text } from '@servd/ui'
import { Fragment } from 'react'
import type { PaymentSlice } from '../types/finance'

// Figma "How guests paid" split-bar ramp (205:51336–51339): brand navy → two lighter blues →
// neutral border for the smallest slice.
const METHOD_COLOR: Record<string, string> = {
  card: 'var(--color-brand)',
  Card: 'var(--color-brand)',
  transfer: '#6b8fed',
  Transfer: '#6b8fed',
  ussd: '#b5c7f5',
  USSD: '#b5c7f5',
  cash: 'var(--color-border)',
  Cash: 'var(--color-border)',
}
const METHOD_LABEL: Record<string, string> = {
  card: 'Card',
  transfer: 'Bank transfer',
  ussd: 'USSD',
  cash: 'Cash',
}

const colorFor = (m: string) => METHOD_COLOR[m] ?? METHOD_COLOR[m.toLowerCase()] ?? 'var(--color-border)'
const labelFor = (m: string) => METHOD_LABEL[m.toLowerCase()] ?? m

/** The "How guests paid" card: a stacked share bar + one row per method. Ports `HowGuestsPaid`
 * (owner-finance-screen.tsx). The bar segments and dots are dynamic colors → inline `style`. */
export function PaymentMixCard({ methods }: Readonly<{ methods: PaymentSlice[] }>) {
  const total = methods.reduce((sum, m) => sum + Number(m.amount.amount), 0)

  return (
    <Box border="border" radius="card" p={5} bg="panel">
      <Stack gap={4}>
        <Text as="h2" size="base" weight="medium">
          How guests paid
        </Text>

        {methods.length === 0 ? (
          <Text size="sm" tone="text-muted">
            No payments in this window yet.
          </Text>
        ) : (
          <>
            <div style={{ display: 'flex', height: 10, gap: 3 }} aria-hidden="true">
              {methods.map((m) => (
                <span key={m.method} style={{ flex: 1, borderRadius: 3, background: colorFor(m.method) }} />
              ))}
            </div>
            <Stack>
              {methods.map((m, i) => {
                const share = total > 0 ? Math.round((Number(m.amount.amount) / total) * 100) : 0
                return (
                  <Fragment key={m.method}>
                    {i > 0 ? <Divider /> : null}
                    <Box py={2}>
                      <Row gap={3} align="center">
                        <span
                          aria-hidden="true"
                          style={{ width: 8, height: 8, borderRadius: 9999, background: colorFor(m.method), flexShrink: 0 }}
                        />
                        <Text size="sm">{labelFor(m.method)}</Text>
                        <Spacer grow />
                        <Text size="sm" tone="text-muted">
                          {share}%
                        </Text>
                        <Box style={{ width: 110, textAlign: 'right' }}>
                          <Text size="sm">{formatMoney(m.amount)}</Text>
                        </Box>
                      </Row>
                    </Box>
                  </Fragment>
                )
              })}
            </Stack>
            <Box bg="page" radius="input" p={3}>
              <Text size="sm" tone="text-muted">
                VAT collected is held for you to file with FIRS. Download the VAT report from Export.
              </Text>
            </Box>
          </>
        )}
      </Stack>
    </Box>
  )
}

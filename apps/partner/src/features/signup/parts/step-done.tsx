import { Avatar, Box, Button, Row, Spacer, Stack, Text } from '@servd/ui'
import { Check } from '@icons'
import { OnboardingHeader } from '../../../app/shell/onboarding-header'
import { HeaderPill } from '../../../app/shell/header-pill'

interface StepDoneProps {
  partnerName: string
  referralLink: string
  bankLabel: string
  onGoDashboard: () => void
}

/** Step 5 — "You're now a Servd partner": a bordered success card + Go to dashboard, under the authed header. */
export function StepDone({ partnerName, referralLink, bankLabel, onGoDashboard }: Readonly<StepDoneProps>) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-panel)', display: 'flex', flexDirection: 'column' }}>
      <OnboardingHeader
        help={false}
        action={
          <Row gap={3} align="center">
            <HeaderPill label="Get help" onClick={() => undefined} />
            <Avatar name={partnerName || 'Partner'} size="sm" tone="green" />
          </Row>
        }
      />
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: '96px 20px' }}>
        {/* Bordered success card — holds the design's proportion (520/1440 ≈ 36vw), clamped. */}
        <Box style={{ width: 'clamp(440px, 36vw, 640px)', maxWidth: '100%', padding: 32 }} radius="card" border="border">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Box
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                background: 'var(--color-positive-bg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-positive-fg)',
              }}
            >
              <Check size={30} />
            </Box>
            <Box style={{ height: 14 }} />
            <Text as="h1" size="title-sm" weight="semibold">
              You’re now a Servd partner
            </Text>
            <Box style={{ height: 14 }} />
            <Text tone="text-muted" align="center">
              Share your link with restaurants. When one joins and starts selling, you start earning.
            </Text>
            <Box style={{ height: 14 }} />

            {/* Recap — grey page-bg fill, no border. */}
            <Box style={{ width: '100%', padding: '14px 16px' }} radius="card" bg="page">
              <Stack gap={2}>
                <RecapLine label="Your link" value={referralLink || 'Ready on your dashboard'} />
                <RecapLine label="You earn" value="20% of our service fee" />
                <RecapLine label="For" value="1 year per restaurant" />
                {bankLabel ? <RecapLine label="Paid to" value={bankLabel} /> : null}
              </Stack>
            </Box>

            <Box style={{ height: 14 }} />
            <Button fullWidth onClick={onGoDashboard}>
              Go to dashboard
            </Button>
            <Box style={{ height: 14 }} />
            <Text size="xs" tone="text-muted" align="center">
              You’ll set a payout PIN the first time you request a payout.
            </Text>
          </div>
        </Box>
      </div>
    </div>
  )
}

function RecapLine({ label, value }: { label: string; value: string }) {
  return (
    <Row gap={3} align="center">
      <Text size="sm" tone="text-muted">
        {label}
      </Text>
      <Spacer grow />
      <Text size="sm" weight="medium">
        {value}
      </Text>
    </Row>
  )
}

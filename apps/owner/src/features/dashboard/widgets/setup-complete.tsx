import { Box, Button, Center, Row, Spacer, Stack, Text } from '@servd/ui'
import { Check } from '@icons'

/**
 * The one-time "all set" card that replaces the setup checklist the moment every onboarding step is
 * done (sprint 020 A-04). Shown for the rest of the visit, then never again — the screen persists the
 * dismissal as soon as it appears, so the next visit has no setup card at all.
 */
export function SetupComplete({
  businessName,
  onClose,
}: Readonly<{ businessName: string; onClose: () => void }>) {
  return (
    <Box border="border" radius="card" p={6} bg="panel" role="status" aria-label="Setup complete">
      <Row gap={4} align="center">
        <Center
          style={{
            width: 40,
            height: 40,
            flexShrink: 0,
            borderRadius: 10,
            backgroundColor: 'var(--color-positive-bg)',
            color: 'var(--color-positive)',
          }}
        >
          <Check size={20} />
        </Center>
        <Stack gap={1}>
          <Text size="base" weight="medium">
            You’re all set
          </Text>
          <Text size="sm" tone="text-muted">
            {businessName} is ready — guests can scan, order and pay from their tables.
          </Text>
        </Stack>
        <Spacer grow />
        <Button variant="secondary" size="sm" onClick={onClose}>
          Got it
        </Button>
      </Row>
    </Box>
  )
}

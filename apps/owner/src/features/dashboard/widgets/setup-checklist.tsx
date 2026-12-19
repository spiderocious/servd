import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge, Box, Button, Center, Grid, ProgressBar, Row, Spacer, Stack, Text } from '@servd/ui'
import { Check } from '@icons'

export interface SetupStep {
  id: string
  label: string
  description: string
  done: boolean
  ctaLabel: string
  route: string
  /** Leading glyph for the step tile (Figma shows a distinct icon per step). */
  icon: ReactNode
}

/**
 * The "Finish setting up {business}" onboarding checklist on the dashboard — a progress header + a
 * two-column grid of steps, each with a Done badge or a CTA. Ported from the setup-steps block of
 * `owner-dashboard-screen.tsx:318`.
 */
export function SetupChecklist({ businessName, steps }: { businessName: string; steps: SetupStep[] }) {
  const navigate = useNavigate()
  const done = steps.filter((s) => s.done).length

  return (
    <Box border="border" radius="card" p={6} bg="panel">
      <Stack gap={5}>
        <Row gap={4} align="center">
          <Stack gap={1}>
            <Text size="base" weight="medium">
              Finish setting up {businessName}
            </Text>
            <Text size="sm" tone="text-muted">
              Complete these steps so guests can scan, order and pay from their tables.
            </Text>
          </Stack>
          <Spacer grow />
          <Row gap={3} align="center">
            <Text size="sm" tone="text-muted">
              {done} of {steps.length} done
            </Text>
            <Box style={{ width: 120 }}>
              <ProgressBar value={done} max={steps.length} label="Setup progress" />
            </Box>
          </Row>
        </Row>

        <Grid cols={2} gap={3}>
          {steps.map((step) => (
            <Box key={step.id} bg="page" radius="card" px={4} py={4}>
              <Row gap={3} align="center">
                <Center
                  style={{
                    width: 40,
                    height: 40,
                    flexShrink: 0,
                    borderRadius: 10,
                    backgroundColor: step.done ? 'var(--color-positive-bg)' : 'var(--color-brand-muted)',
                    color: step.done ? 'var(--color-positive)' : 'var(--color-brand)',
                  }}
                >
                  {step.done ? <Check size={18} /> : step.icon}
                </Center>
                <Stack gap={1} style={{ minWidth: 0 }}>
                  <Text
                    size="sm"
                    weight="medium"
                    tone={step.done ? 'text-muted' : 'text'}
                    truncate
                    style={step.done ? { textDecoration: 'line-through' } : undefined}
                  >
                    {step.label}
                  </Text>
                  <Text size="xs" tone="text-muted" truncate>
                    {step.description}
                  </Text>
                </Stack>
                <Spacer grow />
                {step.done ? (
                  <Badge variant="positive">Done</Badge>
                ) : (
                  <Button variant="primary" size="sm" onClick={() => navigate(step.route)}>
                    {step.ctaLabel}
                  </Button>
                )}
              </Row>
            </Box>
          ))}
        </Grid>
      </Stack>
    </Box>
  )
}

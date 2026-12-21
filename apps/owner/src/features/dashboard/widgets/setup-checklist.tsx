import { useEffect, useState, type ReactNode } from 'react'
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
 * useMaxWidth — true while the viewport is at or below `px`. For the two custom checklist breakpoints
 * (1400 and 1024) that the shared `useBreakpoint()` scale (768/1024) doesn't express. SSR-safe
 * (assumes wide until mounted), updates on viewport change via `matchMedia`.
 */
function useMaxWidth(px: number): boolean {
  const query = `(max-width: ${px}px)`
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

/**
 * The "Finish setting up {business}" onboarding checklist on the dashboard — a progress header + a
 * grid of steps, each with a Done badge or a CTA. Ported from the setup-steps block of
 * `owner-dashboard-screen.tsx:318`.
 *
 * Responsiveness (note-2 #12):
 * - ≤1400px: each step's CTA button drops BELOW its text instead of sitting inline on the right.
 * - ≤1024px: the steps stack one-per-row (1-col), and the header's "{n} of {m} done" + progress bar
 *   drop BELOW the "Complete these steps…" description instead of sitting on the right.
 */
export function SetupChecklist({ businessName, steps }: { businessName: string; steps: SetupStep[] }) {
  const navigate = useNavigate()
  const done = steps.filter((s) => s.done).length

  // Below 1024 the progress moves under the copy and the steps go single-column; below 1400 the step
  // CTA drops under its text (still two columns between 1024–1400).
  const stackHeader = useMaxWidth(1024)
  const buttonBelow = useMaxWidth(1400)

  const progress = (
    <Row gap={3} align="center">
      <Text size="sm" tone="text-muted">
        {done} of {steps.length} done
      </Text>
      <Box style={{ width: 120 }}>
        <ProgressBar value={done} max={steps.length} label="Setup progress" />
      </Box>
    </Row>
  )

  return (
    <Box border="border" radius="card" p={6} bg="panel">
      <Stack gap={5}>
        {/* Header: title + description, with the progress on the right (desktop) or stacked under the
            description (≤1024). */}
        {stackHeader ? (
          <Stack gap={3}>
            <Stack gap={1}>
              <Text size="base" weight="medium">
                Finish setting up {businessName}
              </Text>
              <Text size="sm" tone="text-muted">
                Complete these steps so guests can scan, order and pay from their tables.
              </Text>
            </Stack>
            {progress}
          </Stack>
        ) : (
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
            {progress}
          </Row>
        )}

        <Grid cols={stackHeader ? 1 : 2} gap={3}>
          {steps.map((step) => (
            <StepTile key={step.id} step={step} buttonBelow={buttonBelow} onCta={() => navigate(step.route)} />
          ))}
        </Grid>
      </Stack>
    </Box>
  )
}

/** One step tile: icon + label/description, with its Done badge / CTA inline (wide) or below (≤1400). */
function StepTile({
  step,
  buttonBelow,
  onCta,
}: {
  step: SetupStep
  buttonBelow: boolean
  onCta: () => void
}) {
  const glyph = (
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
  )
  const text = (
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
  )
  const action = step.done ? (
    <Badge variant="positive">Done</Badge>
  ) : (
    <Button variant="primary" size="sm" onClick={onCta}>
      {step.ctaLabel}
    </Button>
  )

  return (
    <Box bg="page" radius="card" px={4} py={4}>
      {buttonBelow ? (
        // ≤1400: icon + text on the first row, the action on its own row underneath, left-aligned to
        // clear the 40px glyph so the button lines up under the text.
        <Stack gap={3}>
          <Row gap={3} align="center">
            {glyph}
            {text}
          </Row>
          <Row>
            <Box style={{ width: 40, flexShrink: 0 }} aria-hidden="true" />
            <Box style={{ marginLeft: 12 }}>{action}</Box>
          </Row>
        </Stack>
      ) : (
        <Row gap={3} align="center">
          {glyph}
          {text}
          <Spacer grow />
          {action}
        </Row>
      )}
    </Box>
  )
}

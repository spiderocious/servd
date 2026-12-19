import { Row, Text } from '@servd/ui'
import { Check } from '@icons'

const STEPS = ['Add photos', 'Read', 'Review'] as const

/**
 * The three-step progress header for the AI Snap flow (Figma 2300:18865): ① Add photos ② Read
 * ③ Review. `current` is the 0-based active step; earlier steps show a check, the active one a filled
 * navy badge, later ones a muted outline.
 */
export function SnapStepper({ current }: { current: number }) {
  return (
    <Row gap={3} align="center">
      {STEPS.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <Row key={label} gap={3} align="center">
            <Row gap={2} align="center">
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 22,
                  height: 22,
                  borderRadius: 999,
                  flexShrink: 0,
                  fontSize: 12,
                  fontWeight: 600,
                  background: done || active ? 'var(--color-brand)' : 'transparent',
                  color: done || active ? '#fff' : 'var(--color-text-muted)',
                  border: done || active ? 'none' : '1px solid var(--color-border-strong)',
                }}
              >
                {done ? <Check size={13} /> : i + 1}
              </span>
              <Text size="body-sm" weight={active ? 'medium' : 'normal'} tone={active || done ? 'text' : 'text-muted'}>
                {label}
              </Text>
            </Row>
            {i < STEPS.length - 1 ? (
              <span
                aria-hidden
                style={{ width: 28, height: 1, background: 'var(--color-border)', flexShrink: 0 }}
              />
            ) : null}
          </Row>
        )
      })}
    </Row>
  )
}

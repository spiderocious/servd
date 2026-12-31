import type { ReactNode } from 'react'
import { ServdMark, Text } from '@servd/ui'

/**
 * The onboarding-wizard shell (Figma 6129:5298 Restaurant / 6129:5372 Location / 6129:5458 Payouts).
 *
 * Unlike the centered `AuthCard` the login/signup/verify screens use, every wizard step shares THIS
 * frame: a full-bleed white header (lockup left, "Need help? Contact support" + a "Save and exit" pill
 * right, bottom border), then a left-offset 440px form column (pl 140 / pr 80 / pt 80). Inside the
 * column, top→bottom: a 5-segment progress strip, the 32px title, a muted subtitle, then the step's
 * own fields + actions row. Composition only — tokens via inline CSS, zero Tailwind (banned in apps).
 */
export function WizardShell({
  current,
  steps = 5,
  title,
  subtitle,
  children,
  onSaveAndExit,
}: {
  /** 0-based index of the current step; earlier segments render done (40% brand), later ones grey. */
  current: number
  /** Total segments in the strip (5 across the whole onboarding flow). */
  steps?: number
  title: ReactNode
  subtitle: ReactNode
  /** The step's fields and actions row. */
  children: ReactNode
  onSaveAndExit?: () => void
}) {
  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-panel-bg)',
      }}
    >
      {/* Header: lockup + help + "Save and exit" pill, bottom border. */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          paddingInline: 40,
          paddingBlock: 18,
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ServdMark size={24} title="Servd" />
          <Text size="lg" weight="semibold">Servd</Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Text size="body-sm" tone="text-muted" style={{ whiteSpace: 'nowrap' }}>
            Need help?{' '}
            <a href="/contact-support" style={{ color: 'var(--color-text-link)', fontWeight: 500, textDecoration: 'none' }}>
              Contact support
            </a>
          </Text>
          <button
            type="button"
            onClick={onSaveAndExit}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              borderRadius: 999,
              border: '1px solid var(--color-border)',
              background: 'var(--color-panel-bg)',
              color: 'var(--color-text)',
              font: 'inherit',
              fontSize: 14,
              fontWeight: 500,
              lineHeight: '20px',
              paddingInline: 12,
              paddingBlock: 6,
              cursor: 'pointer',
            }}
          >
            Save and exit
          </button>
        </div>
      </header>

      {/* Body: a centered form column that GROWS with the viewport so it fills the available width
          proportionally — never a narrow island. The cap is deliberately generous (680px) so a wide
          monitor gives the form real room to breathe. */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          width: '100%',
          paddingInline: 'clamp(24px, 6vw, 80px)',
          paddingTop: 'clamp(72px, 10vh, 144px)',
          paddingBottom: 48,
        }}
      >
        <div style={{ width: 'clamp(400px, 34vw, 680px)', maxWidth: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <ProgressStrip current={current} steps={steps} />
          <div style={{ height: 'clamp(28px, 2.4vw, 40px)' }} />
          <Text as="h1" style={{ fontSize: 'clamp(30px, 2.6vw, 40px)', fontWeight: 500, lineHeight: 1.18, letterSpacing: '-0.025em', width: '100%' }}>
            {title}
          </Text>
          <div style={{ height: 12 }} />
          <Text tone="text-muted" style={{ width: '100%', fontSize: 'clamp(15px, 1.15vw, 17px)', lineHeight: 1.5 }}>
            {subtitle}
          </Text>
          <div style={{ height: 'clamp(32px, 2.8vw, 48px)' }} />
          <div style={{ width: '100%' }}>{children}</div>
        </div>
      </main>
    </div>
  )
}

/** The 5-segment progress strip: done = 16px brand @40%, current = 28px brand, upcoming = 16px grey. */
function ProgressStrip({ current, steps }: { current: number; steps: number }) {
  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }} aria-label={`Step ${current + 1} of ${steps}`}>
      {Array.from({ length: steps }).map((_, i) => {
        const isCurrent = i === current
        const isDone = i < current
        return (
          <span
            key={i}
            style={{
              height: 4,
              width: isCurrent ? 28 : 16,
              borderRadius: 2,
              // done = brand @40% (rgba), current = solid brand, upcoming = subtle grey track.
              background: isCurrent
                ? 'var(--color-brand)'
                : isDone
                  ? 'color-mix(in srgb, var(--color-brand) 40%, transparent)'
                  : 'var(--color-border)',
            }}
          />
        )
      })}
    </div>
  )
}

/**
 * The wizard actions row: an optional circular Back button (44px grey) + a full-width primary button.
 * Matches the Figma Actions frame (gap 10). Pass `onBack` to show the Back circle (steps 2+).
 */
export function WizardActions({
  onBack,
  children,
}: {
  onBack?: () => void
  /** The primary action button (full-width). */
  children: ReactNode
}) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', width: '100%' }}>
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 44,
            height: 44,
            flexShrink: 0,
            borderRadius: 999,
            border: 'none',
            background: 'var(--color-kbd-bg, #efefed)',
            color: 'var(--color-text)',
            cursor: 'pointer',
          }}
        >
          <BackArrow />
        </button>
      ) : null}
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
    </div>
  )
}

function BackArrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  )
}

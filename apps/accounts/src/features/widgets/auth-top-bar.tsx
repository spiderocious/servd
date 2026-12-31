import type { ReactNode } from 'react'
import { Row, ServdMark, Text } from '@servd/ui'
import { Sun, Moon } from '@icons'
import { useTheme } from '../../app/theme/theme-provider'

/**
 * The accounts auth header — a wordmark lockup on the left, a theme toggle (and an optional action,
 * e.g. a "Sign up" / "Sign in" pill) on the right. Mirrors the old frontend `AuthTopBar` so the new
 * cross-app sign-in front door reads like the onboarding login/sign-up it replaces, plus the theme
 * toggle the old bar lacked. Composition only — tokens via inline CSS, zero Tailwind (banned in apps).
 */
export function AuthTopBar({ action }: { action?: ReactNode }) {
  const { theme, toggleTheme } = useTheme()
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: 72,
        paddingInline: 'clamp(16px, 5vw, 78px)',
        background: 'var(--color-panel-bg)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      {/* Wordmark lockup: the Servd symbol + the name. */}
      <Row gap={2} align="center">
        <ServdMark size={24} title="Servd" />
        <Text size="lg" weight="semibold">
          Servd
        </Text>
      </Row>

      <Row gap={3} align="center">
        {/* "Need help? Contact support" — matches the Figma auth header (6129:7422). */}
        <Text size="body-sm" tone="text-muted" style={{ whiteSpace: 'nowrap' }}>
          Need help?{' '}
          <a href="/contact-support" style={{ color: 'var(--color-text-link)', fontWeight: 500, textDecoration: 'none' }}>
            Contact support
          </a>
        </Text>
        <button
          type="button"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={toggleTheme}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 36,
            height: 36,
            borderRadius: 10,
            border: 'none',
            background: 'transparent',
            color: 'var(--color-text-muted)',
            cursor: 'pointer',
          }}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        {action}
      </Row>
    </header>
  )
}

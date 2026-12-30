import type { CSSProperties, ReactNode } from 'react'
import { Button } from '../../primitives/button'
import { Box } from '../../primitives/layout/box'
import { Center } from '../../primitives/layout/center'
import { Flex } from '../../primitives/layout/flex'
import { Stack } from '../../primitives/layout/stack'
import { Text } from '../../primitives/text'
import { ServdMark } from '../servd-mark'

export type ErrorPageVariant = 'not-found' | 'error'

export interface ErrorPageProps {
  /** `not-found` = wrong/old link (404). `error` = something broke on our side (render crash / 5xx). */
  variant: ErrorPageVariant
  /** Primary action. 404: "Go to home". Error: "Try again". */
  onPrimary: () => void
  /** Secondary action. 404: "Contact support". Error: "Go to home". */
  onSecondary: () => void
  /** Opens the contact-support flow from the footer link (error variant only). */
  onContactSupport?: () => void
  /** Footer reference code, e.g. `SV-500`. Error variant only; default `SV-500`. */
  code?: string
  /** When the error happened, shown in the footer. Error variant only; default now. */
  occurredAt?: Date
  /** Optional dev-only detail (the error message) shown under the footer. */
  detail?: ReactNode
}

const COPY: Record<ErrorPageVariant, { title: string; body: string; primary: string; secondary: string }> = {
  'not-found': {
    title: 'Page not found',
    body: 'The page you’re looking for doesn’t exist or may have moved. Let’s get you back to somewhere useful.',
    primary: 'Go to home',
    secondary: 'Contact support',
  },
  error: {
    title: 'Something went wrong',
    body: 'It’s on our side, not yours. Your orders and payments are safe. Try again, and if it keeps happening, let us know.',
    primary: 'Try again',
    secondary: 'Go to home',
  },
}

/** The 404 lockup size: 140px on desktop, scaling down so "4 ◔ 4" never overflows a phone. */
const DIGIT = 'clamp(88px, 28vw, 140px)'
/** Geist renders the digits ~3% smaller in the browser than in Figma's frame, so the glyph is scaled up to match its ink. */
const DIGIT_FONT = `calc(${DIGIT} * 1.029)`

function NotFoundArt() {
  // "4 [Servd mark as 0] 4" — digits are text (Geist semibold 140/140, -4%), the zero is the brand mark
  // (88×111 at 140px → 0.629 w / 0.793 h of the digit size), bottom-aligned with a 12px lift.
  const digit: CSSProperties = {
    fontSize: DIGIT_FONT,
    lineHeight: DIGIT,
    letterSpacing: 0,
    color: 'var(--color-brand)',
    fontWeight: 600,
    margin: 0,
  }
  return (
    <Flex align="end" style={{ gap: 10, overflow: 'hidden' }} aria-label="404" role="img">
      <p style={digit} aria-hidden="true">
        4
      </p>
      <svg
        aria-hidden="true"
        viewBox="0 0 88 111"
        fill="none"
        style={{ height: `calc(${DIGIT} * 0.793)`, width: `calc(${DIGIT} * 0.629)`, marginBottom: `calc(${DIGIT} * 0.0857)` }}
      >
        <path
          d="M35.7617 17.5263C40.3116 17.5263 44 13.6029 44 8.76317C44 3.9234 40.3116 0 35.7617 0C31.2118 0 27.5234 3.9234 27.5234 8.76317C27.5234 13.6029 31.2118 17.5263 35.7617 17.5263Z"
          fill="#FF5A1F"
        />
        <path
          d="M0.0625 61.3423C0.0625 51.2709 3.82366 41.6121 10.5186 34.4907C17.2135 27.3692 26.2937 23.3684 35.7617 23.3684C45.2297 23.3684 54.31 27.3692 61.0047 34.4907C67.6999 41.6121 71.4609 51.2709 71.4609 61.3423H0.0625Z"
          fill="var(--color-brand)"
        />
        <path
          d="M16.5391 73.0264C16.5391 83.0974 20.3002 92.7562 26.9951 99.8778C33.69 106.999 42.7703 111 52.2381 111C61.7064 111 70.7866 106.999 77.4813 99.8778C84.1765 92.7562 87.9375 83.0974 87.9375 73.0264H16.5391Z"
          fill="var(--color-brand)"
        />
      </svg>
      <p style={digit} aria-hidden="true">
        4
      </p>
    </Flex>
  )
}

function ErrorArt() {
  // The brand mark "cracked open": ground line, lid tipped off the bowl, an orange ball and three sparks.
  return (
    <svg aria-hidden="true" width="160" height="140" viewBox="0 0 160 140" fill="none" style={{ maxWidth: '100%' }}>
      <path d="M8 137.6H152" stroke="var(--color-border)" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M50.25 103.958C50.25 112.668 53.5029 121.022 59.2931 127.181C65.0833 133.34 72.9364 136.8 81.1248 136.8C89.3136 136.8 97.1668 133.34 102.957 127.181C108.747 121.022 112 112.668 112 103.958H50.25Z"
        fill="var(--color-brand)"
      />
      <path
        d="M25.2657 100.121C21.7229 92.1632 21.2969 83.2087 24.0813 75.2271C26.8658 67.2454 32.6327 60.8902 40.1133 57.5596C47.5939 54.229 56.1756 54.1958 63.9701 57.4674C71.765 60.7388 78.1343 67.0472 81.6772 75.0045L25.2657 100.121Z"
        fill="var(--color-brand)"
      />
      <path
        d="M124.875 137.558C128.81 137.558 132 134.165 132 129.979C132 125.793 128.81 122.4 124.875 122.4C120.94 122.4 117.75 125.793 117.75 129.979C117.75 134.165 120.94 137.558 124.875 137.558Z"
        fill="#FF5A1F"
      />
      <path
        d="M88 37.6L94.4 32M96.8 46.4L104.8 44M80 30.4L81.6 24.8"
        stroke="#FF5A1F"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function formatTime(d: Date): string {
  return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

/**
 * ErrorPage — the full-page "not found" / "something went wrong" state (Figma "Servd / Error state").
 * Self-contained like `ErrorBoundary`'s fallback (tokens + layout primitives only, no context), so it
 * can render even when a provider is what threw. Navigation is injected via callbacks — the component
 * never imports a router.
 */
export function ErrorPage({
  variant,
  onPrimary,
  onSecondary,
  onContactSupport,
  code = 'SV-500',
  occurredAt,
  detail,
}: ErrorPageProps) {
  const copy = COPY[variant]
  const isError = variant === 'error'
  return (
    <Box as="main" bg="page" style={{ position: 'relative', minHeight: '100dvh' }}>
      <Box style={{ position: 'absolute', insetInlineStart: 40, top: 32, color: 'var(--color-brand)' }}>
        <ServdMark size={isError ? 26 : 24} title="Servd" />
      </Box>
      {/* The block sits a touch above true centre, as in the frames (-17px 404, -31px error). */}
      <Center style={{ minHeight: '100dvh', paddingInline: 24, paddingBottom: isError ? 60 : 32 }}>
        <Stack align="center" style={{ width: '100%', maxWidth: 400 }}>
          {isError ? <ErrorArt /> : <NotFoundArt />}
          <Box style={{ height: isError ? 20 : 16 }} />
          <Text as="h1" align="center" weight="semibold" style={{ fontSize: 26, lineHeight: '32px', letterSpacing: 'normal' }}>
            {copy.title}
          </Text>
          <Box style={{ height: 8 }} />
          <Text align="center" tone="text-muted" style={{ fontSize: 15, lineHeight: '22px', letterSpacing: 'normal' }}>
            {copy.body}
          </Text>
          <Box style={{ height: 28 }} />
          <Flex wrap justify="center" align="start" style={{ gap: 10 }}>
            <Button size="lg" variant="primary" onClick={onPrimary}>
              {copy.primary}
            </Button>
            <Button size="lg" variant="secondary" onClick={onSecondary} style={{ background: 'var(--color-panel-bg)', borderColor: 'var(--color-border-subtle)', height: 46, paddingInline: 23 }}>
              {copy.secondary}
            </Button>
          </Flex>
          <Box style={{ height: 24 }} />
          {isError ? (
            <Text size="xs" tone="text-muted" align="center">
              {`Error ${code} · ${formatTime(occurredAt ?? new Date())} · `}
              <button
                type="button"
                onClick={onContactSupport}
                className="cursor-pointer border-0 bg-transparent p-0 font-medium text-brand hover:underline"
                style={{ font: 'inherit', fontWeight: 500 }}
              >
                Contact support
              </button>
            </Text>
          ) : (
            <Text size="xs" tone="text-muted" align="center">
              Error 404
            </Text>
          )}
          {detail ? (
            <Box
              border="border"
              radius="card"
              bg="panel"
              style={{ marginTop: 16, maxWidth: '100%', overflowX: 'auto', paddingInline: 12, paddingBlock: 8 }}
            >
              {detail}
            </Box>
          ) : null}
        </Stack>
      </Center>
    </Box>
  )
}

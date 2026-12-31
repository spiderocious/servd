import { Button } from '../../primitives/button'
import { Box } from '../../primitives/layout/box'
import { Center } from '../../primitives/layout/center'
import { Stack } from '../../primitives/layout/stack'
import { Text } from '../../primitives/text'
import { Lock } from '../../icons'

export interface AccessDeniedProps {
  /** What the person tried to open, e.g. "Reports". Shown in the sentence. */
  what?: string
  /** The refusal code (SV-PERM-ERR-nnnn) so support can tell exactly which permission was missing. */
  code?: string
  /** Where "Go home" leads. */
  onHome: () => void
  /** Optional: opens the contact-support flow. */
  onContactSupport?: () => void
}

/**
 * AccessDenied — the in-page "you don't have access to this" state, shown inside the app shell when a
 * signed-in person opens a screen their roles don't include. A separate component from `ErrorPage` on
 * purpose: this one lives INSIDE the shell (sidebar stays), is calm rather than alarming, and carries the
 * permission's own code. Navigation is injected; it never imports a router.
 */
export function AccessDenied({ what, code, onHome, onContactSupport }: AccessDeniedProps) {
  return (
    <Center as="section" style={{ minHeight: 420, paddingInline: 24 }}>
      <Stack align="center" style={{ maxWidth: 380 }}>
        <Box style={{ color: 'var(--color-text-muted)' }}>
          <Lock size={32} aria-hidden="true" />
        </Box>
        <Box style={{ height: 12 }} />
        <Text as="h1" align="center" weight="semibold" style={{ fontSize: 20, lineHeight: '26px' }}>
          You don’t have access to {what ?? 'this'}
        </Text>
        <Box style={{ height: 6 }} />
        <Text align="center" tone="text-muted" style={{ fontSize: 14, lineHeight: '20px' }}>
          Your role doesn’t include this part of the restaurant. Ask the owner or a manager if you need it.
        </Text>
        <Box style={{ height: 20 }} />
        <Button variant="primary" onClick={onHome}>
          Go home
        </Button>
        {onContactSupport ? (
          <>
            <Box style={{ height: 8 }} />
            <Button variant="secondary" onClick={onContactSupport}>
              Contact support
            </Button>
          </>
        ) : null}
        {code ? (
          <>
            <Box style={{ height: 16 }} />
            <Text size="xs" tone="text-muted" align="center">
              {code}
            </Text>
          </>
        ) : null}
      </Stack>
    </Center>
  )
}

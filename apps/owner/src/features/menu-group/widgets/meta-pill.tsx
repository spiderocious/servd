import type { ReactNode } from 'react'
import { Box, Row, Text } from '@servd/ui'

/**
 * A static, non-interactive info pill: a leading icon + a short label on a muted rounded surface
 * (e.g. "Always shown" / "Scheduled" under the menu title). Ported from the hand-rolled `MetaPill`
 * (`owner-menu-group-screen.tsx:596`). App-local because it's a one-screen label composition; built
 * from layout primitives + `Text` so it carries zero raw Tailwind.
 */
export function MetaPill({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <Box radius="pill" bg="badge-bg" px={3} py={1}>
      <Row gap={2} align="center">
        {icon}
        <Text as="span" size="sm" weight="medium">
          {children}
        </Text>
      </Row>
    </Box>
  )
}

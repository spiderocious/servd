import type { ReactNode } from 'react'
import { Box, Text } from '@servd/ui'

/**
 * The honest-disclosure callout the report screens use where a breakdown has no backend yet. Ports
 * the `rounded border bg-page-bg p-4` notice blocks from the report screens.
 */
export function ReportNotice({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <Box border="border" radius="card" p={4} bg="page">
      <Text size="sm" tone="text-muted">
        {children}
      </Text>
    </Box>
  )
}

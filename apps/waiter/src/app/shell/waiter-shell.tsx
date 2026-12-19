import type { ReactNode } from 'react'
import { AppShell, Avatar, Box, Row, Stack, Text } from '@servd/ui'
import { useAuth } from '@servd/api'
import { useBranchId, useCalls, useShiftQuery } from '../../data/use-waiter'
import { WaiterNav } from './waiter-nav'
import { ShiftPill } from './shift-pill'

/** Format a shift end time like "until 11:30 pm". */
function shiftEndLabel(endsAt: string | null | undefined): string | null {
  if (!endsAt) return null
  const t = new Date(endsAt).toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true })
  return `until ${t}`
}

/**
 * The waiter shell: `AppShell` in `bottom-bar` mode (bottom tab bar on phone, left rail on tablet+,
 * owned by AppShell). The header carries the waiter's avatar + name + shift-end line and the shift
 * pill; the Calls/Orders/Tables/Me nav is the primary nav, with a live "waiting calls" badge. Each
 * screen wraps its content in `<WaiterShell>`, mirroring the old per-screen `WaiterShell`.
 */
export function WaiterShell({ children }: Readonly<{ children: ReactNode }>) {
  const { user } = useAuth()
  const branchId = useBranchId()
  const callsQ = useCalls(branchId)
  const shiftQ = useShiftQuery()

  const callsWaiting = (callsQ.data ?? []).filter((c) => c.status === 'waiting').length
  const status = shiftQ.data?.current?.state ?? 'off'
  const endLabel = shiftEndLabel(shiftQ.data?.current?.endsAt)
  const name = user?.name ?? 'Waiter'

  return (
    <AppShell
      nav={{ kind: 'bottom-bar' }}
      primaryNav={<WaiterNav callsWaiting={callsWaiting} />}
      header={
        <Row gap={3} align="center">
          <Avatar name={name} size="md" tone="green" />
          <Stack gap={1}>
            <Text size="sm" weight="semibold" truncate>
              {name}
            </Text>
            {endLabel && (
              <Text size="xs" tone="text-muted" truncate>
                {endLabel}
              </Text>
            )}
          </Stack>
        </Row>
      }
      headerExtra={<ShiftPill status={status} />}
      content={<Box p={4}>{children}</Box>}
    />
  )
}

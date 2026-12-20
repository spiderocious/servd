import type { ReactNode } from 'react'
import { AppShell, Avatar, Box, Row, Stack, Text } from '@servd/ui'
import { useAuth } from '@servd/api'
import { Sun, Moon } from '@icons'
import { useBranchId, useCalls, useShiftQuery } from '../../data/use-waiter'
import { useTheme } from '../theme/theme-provider'
import { WaiterNav } from './waiter-nav'
import { ShiftPill } from './shift-pill'

/** A 36px square icon button — same construction as owner/admin's top-bar theme toggle. */
const ICON_BTN =
  'flex size-[36px] shrink-0 items-center justify-center rounded-[8px] text-text-muted transition-colors hover:bg-page'

/** The theme toggle, identical look/behavior to owner/admin's `ShellTopBarActions`. */
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      type="button"
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggleTheme}
      className={ICON_BTN}
    >
      {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}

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
      headerExtra={
        <Row gap={3} align="center">
          <ShiftPill status={status} />
          <ThemeToggle />
        </Row>
      }
      content={<Box p={4}>{children}</Box>}
    />
  )
}

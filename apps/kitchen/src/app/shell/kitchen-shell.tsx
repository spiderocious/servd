import type { ReactNode } from 'react'
import { Box } from '@servd/ui'
import { KitchenTopBar } from './kitchen-top-bar'
import type { KitchenHeaderStats, KitchenView } from './kitchen-top-bar'

export type KitchenTab = KitchenView
export type { KitchenHeaderStats }

/** Visually hidden but read by screen readers: every page needs one h1 and the shell has no visible page title. */
const SR_ONLY = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
} as const

interface KitchenShellProps {
  active: KitchenTab
  restaurantName: string
  branchName: string
  headerStats?: KitchenHeaderStats
  children: ReactNode
}

/**
 * The kitchen shell: the Figma kitchen top bar (`KitchenTopBar`, nodes 2108:429 / 2107:395) over a
 * full-height page-background content region. Rebuilt from the old `AppShell` + `Tabs` composition,
 * which used the wrong view-switch design (flagged in note-01). The kitchen is a single-surface kiosk
 * app — one bar, one board — so it does not need the owner/admin sidebar `AppShell`.
 */
export function KitchenShell({
  active,
  restaurantName,
  branchName,
  headerStats,
  children,
}: Readonly<KitchenShellProps>) {
  return (
    <Box bg="page" style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <KitchenTopBar
        active={active}
        restaurantName={restaurantName}
        branchName={branchName}
        headerStats={headerStats}
      />
      <main style={{ flex: 1, minHeight: 0 }}>
        <h1 style={SR_ONLY}>{`Kitchen ${active}`}</h1>
        {children}
      </main>
    </Box>
  )
}

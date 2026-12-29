import { Outlet, useLocation } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useAuth } from '@servd/api'
import { AppShell } from '@servd/ui'
import { useUnattendedCallAlert } from './api/use-unattended-call-alert'
import { ShellNav } from './shell-nav'
import { ShellTopBarHeader, ShellTopBarActions } from './shell-top-bar'
import { MobileBottomNav } from './mobile-bottom-nav'
import { OwnerExportTray } from '../exports/owner-export-tray'

/** Map a pathname to the top-bar title. Longest-prefix match so nested routes inherit their section. */
const TITLES: ReadonlyArray<readonly [string, string]> = [
  [ROUTES.OWNER.MORE.absPath, 'More'],
  [ROUTES.OWNER.SETTINGS.absPath, 'Settings'],
  [ROUTES.OWNER.REPORTS.absPath, 'Reports'],
  [ROUTES.OWNER.PAYOUTS.absPath, 'Finance'],
  [ROUTES.OWNER.TABLES.absPath, 'Tables & QR'],
  [ROUTES.OWNER.MENU.absPath, 'Menus'],
  [ROUTES.OWNER.ORDERS.absPath, 'Orders'],
  [ROUTES.OWNER.DASHBOARD.absPath, 'Home'],
]

function titleFor(pathname: string): string {
  for (const [prefix, title] of TITLES) {
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) return title
  }
  return 'Servd'
}

/**
 * The owner console shell: `AppShell` in `sidebar` mode, wiring the owner nav into `primaryNav`, the
 * page title + search into `header`, and the sound/theme/account cluster into `headerExtra`. The
 * routed feature screen renders through `<Outlet/>` into `content`. Ported from `owner-shell.tsx`.
 */
export function OwnerShell() {
  const { pathname } = useLocation()
  const { user } = useAuth()
  useUnattendedCallAlert(user?.homeBranchId)

  // The primary full-width content screens run on a SINGLE mobile gutter (go-live note-2 #4 for the
  // dashboard, #15 for Orders / Menus / Tables): each screen drops its own phone inset, so the shell is
  // the only gutter layer — a flat 16px side / 32px top+bottom on phone (no double-padding). The screen
  // keeps its own desktop inset, so the shell holds the phone gutter back at tablet/desktop for these
  // routes. Every other route keeps the shell's standard gutter at all widths.
  // Exact paths only: the Menus list is `/owner/menu`, but `/owner/menu/<group>` is a different screen
  // (MenuGroupScreen) with its own inset that must keep the standard gutter.
  const FULL_WIDTH_CONTENT: ReadonlyArray<string> = [
    ROUTES.OWNER.DASHBOARD.absPath,
    ROUTES.OWNER.ORDERS.absPath,
    ROUTES.OWNER.MENU.absPath,
    ROUTES.OWNER.TABLES.absPath,
  ]
  const isFullWidthContent = FULL_WIDTH_CONTENT.includes(pathname)

  return (
    <AppShell
      nav={{ kind: 'sidebar' }}
      primaryNav={<ShellNav />}
      mobileBottomNav={<MobileBottomNav />}
      header={<ShellTopBarHeader title={titleFor(pathname)} />}
      headerExtra={<ShellTopBarActions />}
      content={
        <div
          className={
            isFullWidthContent
              ? 'flex w-full flex-col px-[16px] py-[32px] md:px-[32px] md:pt-[24px] md:pb-[32px] lg:px-[40px] lg:pt-[32px] lg:pb-[24px]'
              : 'flex w-full flex-col px-[16px] pt-[20px] pb-[32px] md:px-[32px] md:pt-[24px] lg:px-[40px] lg:pt-[32px] lg:pb-[24px]'
          }
        >
          <Outlet />
          <OwnerExportTray />
        </div>
      }
    />
  )
}

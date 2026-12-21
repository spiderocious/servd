import { Outlet, useLocation } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { AppShell } from '@servd/ui'
import { ShellNav } from './shell-nav'
import { ShellTopBarHeader, ShellTopBarActions } from './shell-top-bar'
import { MobileBottomNav } from './mobile-bottom-nav'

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

  return (
    <AppShell
      nav={{ kind: 'sidebar' }}
      primaryNav={<ShellNav />}
      mobileBottomNav={<MobileBottomNav />}
      header={<ShellTopBarHeader title={titleFor(pathname)} />}
      headerExtra={<ShellTopBarActions />}
      content={
        <div className="flex w-full flex-col px-[16px] pt-[20px] pb-[32px] md:px-[32px] md:pt-[24px] lg:px-[40px] lg:pt-[32px] lg:pb-[24px]">
          <Outlet />
        </div>
      }
    />
  )
}

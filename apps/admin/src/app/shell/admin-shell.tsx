import { Outlet, useLocation } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { AppShell } from '@servd/ui'
import { ShellNav } from './shell-nav'
import { ShellTopBarHeader, ShellTopBarActions } from './shell-top-bar'

/** Map a pathname to the top-bar title. Longest-prefix match so nested routes inherit their section. */
const TITLES: ReadonlyArray<readonly [string, string]> = [
  [ROUTES.ADMIN.SETTINGS_CONFIG.absPath, 'Platform config'],
  [ROUTES.ADMIN.SETTINGS_PROVIDERS.absPath, 'Providers'],
  [ROUTES.ADMIN.SUPPORT.absPath, 'Support inbox'],
  [ROUTES.ADMIN.OPERATORS.absPath, 'Operators'],
  [ROUTES.ADMIN.AUDIT.absPath, 'Audit log'],
  [ROUTES.ADMIN.CODES.absPath, 'Codes registry'],
  [ROUTES.ADMIN.MONEY.absPath, 'Money ops'],
  [ROUTES.ADMIN.BUSINESSES.absPath, 'Businesses'],
  [ROUTES.ADMIN.DASHBOARD.absPath, 'Ops dashboard'],
]

function titleFor(pathname: string): string {
  for (const [prefix, title] of TITLES) {
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) return title
  }
  return 'Servd Admin'
}

/**
 * The admin console shell: `AppShell` in `sidebar` mode, wiring the perm-gated admin nav into
 * `primaryNav`, the page title into `header`, and the theme/account cluster into `headerExtra`. The
 * routed feature screen renders through `<Outlet/>` into `content`.
 *
 * CRITICAL (owner-app lesson): `AppShell`'s content `<main>` has ZERO padding, so the Outlet is
 * wrapped here with the inset container. It FILLS the panel width — no `max-w` + `mx-auto`, which
 * would squash the wide dashboard/table screens.
 */
export function AdminShell() {
  const { pathname } = useLocation()

  return (
    <AppShell
      nav={{ kind: 'sidebar' }}
      primaryNav={<ShellNav />}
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
